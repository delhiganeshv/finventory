"""Check repository markup and prevent Vue template lint suppression."""

import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path


def normalise_url(value):
    # Browsers discard these characters when interpreting a URL scheme.
    return re.sub(r"[\t\r\n]", "", value).strip("".join(map(chr, range(33))))


class MarkupCheck(HTMLParser):
    def __init__(self, vue=False):
        super().__init__(convert_charrefs=True)
        self.vue = vue
        self.in_script = False
        self.errors = []

    def report(self, message):
        self.errors.append((self.getpos()[0], message))

    def handle_starttag(self, tag, attrs):
        if tag == "base":
            self.report("Base elements can redirect relative script URLs")
        for name, value in attrs:
            if re.match(r"^on[a-z]", name, re.I):
                self.report(f"Inline event attribute {name}")
            if value is not None and normalise_url(value).lower().startswith("javascript:"):
                self.report("JavaScript URL")
            if name == "srcdoc" and value:
                embedded = MarkupCheck()
                embedded.feed(value)
                embedded.close()
                for _, message in embedded.errors:
                    self.report(f"Embedded document: {message}")
        if tag == "script" and not self.vue:
            self.in_script = True
            source = normalise_url(dict(attrs).get("src") or "").replace("\\", "/")
            path = re.split(r"[?#]", source, maxsplit=1)[0]
            remote = source.startswith("//") or re.match(r"^[a-z][a-z0-9+.-]*:", source, re.I)
            if not path or remote:
                self.report("Script must load from a local external file")

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_script = False

    def handle_data(self, data):
        if self.in_script and data.strip():
            self.report("Inline script content")

    def handle_comment(self, data):
        if self.vue and re.match(r"\s*eslint-(?:disable|enable)\b", data):
            self.report("Vue template lint suppression is prohibited")


def check_markup(content, vue=False):
    parser = MarkupCheck(vue)
    parser.feed(content)
    parser.close()
    return parser.errors


def main():
    root = Path(__file__).resolve().parents[2]
    paths = subprocess.check_output(
        ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], cwd=root
    ).split(b"\0")
    failed = False
    checked = 0
    for raw in sorted(set(paths)):
        path = Path(raw.decode("utf-8"))
        if path.parts[:3] == ("docs", "design", "screens") or path.suffix.lower() not in {".html", ".htm", ".xhtml", ".svg", ".vue"}:
            continue
        file = root / path
        if not file.is_file():
            continue
        checked += 1
        try:
            for line, message in check_markup(file.read_text(encoding="utf-8"), path.suffix.lower() == ".vue"):
                print(f"{path}:{line}: {message}")
                failed = True
        except (UnicodeError, ValueError) as error:
            print(f"{path}: Could not check markup ({error})")
            failed = True
    print(f"Checked {checked} application and fixture markup files")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
