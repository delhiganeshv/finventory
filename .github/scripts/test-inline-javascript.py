"""Verify the markup gate with inert source samples."""

from runpy import run_path
from pathlib import Path

check = run_path(str(Path(__file__).with_name("check-inline-javascript.py")))["check_markup"]

valid = [
    ('<script src="/assets/start.js"></script>', False),
    ('<script type="module" src="./main.ts"></script>', False),
    ('<script setup lang="ts">const ready = true</script><template><button @click="activate">Go</button></template>', True),
]
invalid = [
    ("<script>activate()</script>", False),
    ('<script src="/start.js">activate()</script>', False),
    ('<script src="https://example.invalid/start.js"></script>', False),
    ('<script src="//example.invalid/start.js"></script>', False),
    ('<base href="https://example.invalid/"><script src="./start.js"></script>', False),
    ('<script src=""></script>', False),
    ('<button ONCLICK="activate()">Go</button>', False),
    ('<a href="java&#x09;script:activate()">Go</a>', False),
    ('<template><button onclick="activate()">Go</button></template>', True),
    ('<template><a href="JaVaScRiPt:activate()">Go</a></template>', True),
    ('<template><!-- eslint-disable vue/no-restricted-syntax --><button>Go</button></template>', True),
    ('<iframe srcdoc="&lt;script&gt;activate()&lt;/script&gt;"></iframe>', False),
]

for source, vue in valid:
    assert not check(source, vue), source
for source, vue in invalid:
    assert check(source, vue), source

print(f"{len(valid) + len(invalid)} markup enforcement cases passed")
