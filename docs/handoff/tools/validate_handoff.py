"""Validate the handoff's graph, asset list and GLB structure with Python stdlib."""
import csv,json,struct
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
g=json.loads((ROOT/'backlog/beads-plan.json').read_text())
nodes={n['key']:n for n in g['nodes']}
assert len(nodes)==len(g['nodes']), "Duplicate task keys"
assert all(n['title'] and n['description'] and n['acceptance_criteria'] for n in nodes.values())
dep={key:set() for key in nodes}
for edge in g['edges']:
    a,b=edge['from_key'],edge['to_key']
    assert a in nodes and b in nodes and a!=b
    assert edge['type']=='blocks' and b not in dep[a]
    dep[a].add(b)
seen=set()
def visit(key,trail):
    assert key not in trail, f"Graph cycle: {key}"
    if key in seen: return
    for pre in dep[key]: visit(pre,trail|{key})
    seen.add(key)
for key in nodes: visit(key,set())
def ancestors(key):
    r=set()
    for pre in dep[key]: r.add(pre);r.update(ancestors(pre))
    return r
for phase in (2,3,4):
    for key,n in nodes.items():
        if f'phase-{phase}' in n['labels']:
            assert f'gate{phase-1}' in ancestors(key), f'{key} bypasses prior gate'
ready=[key for key,v in dep.items() if not v]
assert ready==['device'], ready
with (ROOT/'assets/asset-inventory.csv').open(newline='') as f: assets=list(csv.DictReader(f))
assert len({a['asset_id'] for a in assets})==len(assets)
p=ROOT/'assets/prototype/panda-proxy.glb'
data=p.read_bytes()
magic,version,length=struct.unpack_from('<4sII',data)
assert (magic,version,length)==(b'glTF',2,len(data))
jsonlen,kind=struct.unpack_from('<I4s',data,12)
assert kind==b'JSON'
j=json.loads(data[20:20+jsonlen])
assert all('uri' not in b for b in j['buffers'])
prim=j['meshes'][0]['primitives'][0]
assert 'COLOR_0' in prim['attributes'] and 'POSITION' in prim['attributes']
ntri=j['accessors'][prim['indices']]['count']//3
assert ntri==2600
print(f"PASS: {len(nodes)} tasks, {len(g['edges'])} dependency edges, no cycles, every phase gate enforced; ready: {', '.join(ready)}.")
print(f"PASS: {len(assets)} unique asset rows; self-contained proxy GLB: {ntri} triangles, {len(data)} bytes, vertex colors.")
print("Structural only: bd CLI import, browser rendering, actual device performance, production art and full Khronos validation remain untested.")
