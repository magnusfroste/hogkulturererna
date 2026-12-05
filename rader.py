#!/usr/bin/env python3
"""rader.py – plockar ut exakt de meningar appen säger ur public/data.js,
spelar in dem som mp3 (fixa_ljud.py, röst omni) och skriver public/ljud/lines.js.
Kör: python3 rader.py"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
FIXA = "/opt/data/projects/skolappar-tools/rost/fixa_ljud.py"
LJUD = os.path.join(HERE, "public", "ljud")
JS = r"""
const fs = require('fs'), vm = require('vm'), crypto = require('crypto');
const sb = { window: {}, console };
sb.globalThis = sb;
vm.createContext(sb);
vm.runInContext(fs.readFileSync('public/data.js', 'utf8'), sb);
const D = sb.window.HK;
const ut = [];
D.nivaer.forEach((nv) => {
  ut.push(nv.intro); ut.push(nv.fel1);
  nv.uppgifter.forEach((u) => { ut.push(u.q); ut.push(u.bra); ut.push(u.fel2); });
});
['start', 'klarniva', 'klar'].forEach((k) => ut.push(D.FRASER[k]));
const seen = new Set();
const unika = ut.filter((t) => t && !seen.has(t) && seen.add(t));
const rader = {};
unika.forEach((t) => { rader[t] = crypto.createHash('sha1').update(t).digest('hex').slice(0, 10); });
console.log(JSON.stringify(rader, null, 1));
"""

def main():
    rader = json.loads(subprocess.check_output(["node", "-e", JS], cwd=HERE).decode())
    rad_fil = os.path.join(HERE, "rader.json")
    with open(rad_fil, "w", encoding="utf-8") as f:
        json.dump(rader, f, ensure_ascii=False, indent=1)
    subprocess.run([sys.executable, FIXA, rad_fil, LJUD], check=True)
    with open(rad_fil, encoding="utf-8") as f:
        rader = json.load(f)
    with open(os.path.join(LJUD, "lines.js"), "w", encoding="utf-8") as f:
        f.write("window.__ROST = " + json.dumps(rader, ensure_ascii=False, indent=1) + ";\n")
    print("repliker:", len(rader))

if __name__ == "__main__":
    main()
