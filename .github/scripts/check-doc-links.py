"""Check tracked Markdown's repository-relative links and heading fragments."""

import re
import subprocess
import unicodedata
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit

root = Path.cwd().resolve()
tracked = {
    Path(path)
    for path in subprocess.check_output(["git", "ls-files", "-z"])
    .decode("utf-8")
    .split("\0")
    if path
}
markdown = {path for path in tracked if path.suffix.lower() == ".md"}
fence = re.compile(r"^\s{0,3}(`{3,}|~{3,})")
heading = re.compile(r"^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$")
inline_link = re.compile(r"\]\(\s*(<[^>]+>|[^\s)]+)")
reference = re.compile(r"^\s{0,3}\[[^\]]+\]:\s*(<[^>]+>|\S+)")


def lines(path):
    active_fence = None
    for number, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(), 1):
        match = fence.match(line)
        if match:
            marker = match[1]
            if active_fence is None:
                active_fence = marker
            elif marker.startswith(active_fence) and not line[match.end():].strip():
                active_fence = None
        elif active_fence is None:
            yield number, line


def anchors(path):
    used = Counter()
    for _, line in lines(path):
        match = heading.match(line)
        if not match:
            continue
        title = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", match[1]).lower()
        stem = "".join(
            "-" if char == " " else char
            for char in title
            if char == " " or char in "-_" or unicodedata.category(char)[0] in "LMN"
        )
        count = used[stem]
        used[stem] += 1
        yield f"{stem}-{count}" if count else stem


fragments = {path: set(anchors(path)) for path in markdown}
errors = []
for source in sorted(markdown):
    for number, line in lines(source):
        line = re.sub(r"(`+).*?\1", "", line)
        for match in [*inline_link.finditer(line), *reference.finditer(line)]:
            url = urlsplit(match[1].strip("<>"))
            if url.scheme or url.netloc or url.path.startswith("/"):
                continue
            target = source
            if url.path:
                absolute = (source.parent / unquote(url.path)).resolve()
                if not absolute.is_relative_to(root):
                    errors.append(f"{source}:{number}: link leaves the repository: {match[1]}")
                    continue
                target = absolute.relative_to(root)
            if target not in tracked and not any(target in file.parents for file in tracked):
                errors.append(f"{source}:{number}: missing target: {match[1]}")
            elif target in fragments and url.fragment and unquote(url.fragment) not in fragments[target]:
                errors.append(f"{source}:{number}: missing heading: {match[1]}")

if errors:
    raise SystemExit("\n".join(errors))
print(f"Checked local links in {len(markdown)} tracked Markdown files")
