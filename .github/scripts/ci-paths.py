"""Select jobs from NUL-delimited paths in the candidate diff."""

import sys
from pathlib import Path

paths = Path(sys.argv[1]).read_bytes().split(b"\0")
ci_changed = any(path.startswith(b".github/") or path == b".gitattributes" for path in paths)
client = ci_changed or any(path.startswith(b"client/") for path in paths)
server = ci_changed or any(path.startswith((b"server/", b"local/")) for path in paths)
stack = client or server or any(
    path in {b"compose.yaml", b".dockerignore", b".env.example"}
    for path in paths
)

for name, selected in {"client": client, "server": server, "stack": stack}.items():
    print(f"{name}={str(selected).lower()}")
