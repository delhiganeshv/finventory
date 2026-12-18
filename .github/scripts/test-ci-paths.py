"""Exercise path routing, including checkout changes that affect both components."""

import subprocess
import sys
import tempfile
from pathlib import Path

script = Path(__file__).with_name("ci-paths.py")
cases = {
    b"docs/STATUS.md": ("false", "false", "false"),
    b"client/src/App.vue": ("true", "false", "true"),
    b"server/pom.xml": ("false", "true", "true"),
    b"local/postgres/Dockerfile": ("false", "true", "true"),
    b"compose.yaml": ("false", "false", "true"),
    b".gitattributes": ("true", "true", "true"),
    b".github/workflows/ci.yml": ("true", "true", "true"),
}

with tempfile.TemporaryDirectory() as directory:
    changed = Path(directory) / "changed"
    for path, expected in cases.items():
        changed.write_bytes(path + b"\0")
        result = subprocess.check_output([sys.executable, script, changed], text=True)
        actual = dict(line.split("=") for line in result.splitlines())
        assert actual == dict(zip(("client", "server", "stack"), expected)), path

print(f"{len(cases)} CI path routing cases passed")
