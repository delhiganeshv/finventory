"""Enforce the exact M01-T01 dev-only disposition while retaining full reports."""

import json
import sys
from pathlib import Path

report = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))
packages = json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))["packages"]

# See docs/DECISIONS.md#m01-t01-development-dependency-risk.
approved = {
    "@vue/test-utils": ("2.6.0", {"js-beautify"}),
    "js-beautify": ("2.0.3", {"editorconfig", "glob"}),
    "editorconfig": ("3.0.2", {"minimatch"}),
    "glob": ("13.0.7", {"minimatch", "GHSA-qxr8-q827-836c", "GHSA-c6wh-w8c3-cv3g"}),
    "minimatch": ("10.2.6", {"GHSA-g3hv-75wg-m249", "GHSA-c859-jr93-m5j4"}),
}

if report.get("error") or not isinstance(report.get("vulnerabilities"), dict):
    sys.exit("npm audit did not return a vulnerability report")

unexpected = []
for name, finding in sorted(report["vulnerabilities"].items()):
    expected_version, allowed_causes = approved.get(name, (None, set()))
    causes = {
        cause if isinstance(cause, str) else cause["url"].rsplit("/", 1)[-1]
        for cause in finding["via"]
    }
    if name == "minimatch":
        allowed_nodes = {
            "node_modules/editorconfig/node_modules/minimatch",
            "node_modules/glob/node_modules/minimatch",
        }
    else:
        allowed_nodes = {f"node_modules/{name}"}
    nodes = set(finding["nodes"])
    if (
        finding["severity"] != "moderate"
        or not causes
        or not causes <= allowed_causes
        or not nodes
        or not nodes <= allowed_nodes
        or any(
            packages[node]["version"] != expected_version or packages[node].get("dev") is not True
            for node in nodes
        )
    ):
        unexpected.append(name)
    else:
        print(f"{name}: existing moderate development finding under the recorded owner disposition")

if unexpected:
    sys.exit("npm findings requiring review: " + ", ".join(unexpected))
