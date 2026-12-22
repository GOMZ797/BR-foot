"""Rebuild the local code graph. Install graphifyy==0.9.132 in a venv first."""
import json, os, shutil, subprocess, tempfile
from pathlib import Path
root = Path(__file__).resolve().parents[1]
out = root / "graphify-out"
out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory(prefix="brfoot-graph-") as tmp:
    stage = Path(tmp)
    (stage / "src").mkdir()
    shutil.copy2(root / "src/game.js", stage / "src/game.js")
    subprocess.run(["graphify", "update", "."], cwd=stage, check=True)
    generated = stage / "graphify-out"
    for name in ("graph.json", "GRAPH_REPORT.md"):
        text = (generated / name).read_text()
        text = text.replace(str(stage) + "/", "").replace("graphwork/src/", "src/")
        (out / name).write_text(text)
print("Grafo atualizado em graphify-out/")
