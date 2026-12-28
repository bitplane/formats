---
id: common-layer-interface
name: "Common Layer Interface (CLI)"
also_known_as: ["CLI", "Common Layer Interface"]
kinds: ["3D model or scene"]
extensions: ["cli"]
mime_types: []
platforms: []
developers: ["CLI Development Group"]
first_released: "<=1994"
date_basis: "sourced limit: the page with the description has been on the web since September 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Common Layer Interface (CLI)

A format for 3D printing machines. A solid object is stored as a stack of flat layers, each with its outlines and the lines that fill them. European companies and institutes agreed on it in a research project on rapid prototyping, among them BIBA, BMW, Fiat, EOS and Mercedes-Benz.

## How to recognise it

Every file starts with a header in text, also when the rest is binary. The header begins with `$$HEADERSTART` and ends with `$$HEADEREND`. It contains `$$ASCII` or `$$BINARY`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [CommonLayerInterfaceLibrary](https://github.com/princetn/CommonLayerInterfaceLibrary/tree/1bb93a664fde7d9e2abe14c3f00e6a91cb86e6aa), C++, GPL | reads the text and the binary kind |
| [slice2mesh](https://github.com/mlivesu/slice2mesh/tree/22410198c29649b8983cac7c48a3ac729eea7554), C++, with source | reads the layers and makes a solid mesh from them |
| 3D Converter | the author of this closed program lists the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Common Layer Interface (CLI), version 2.0, a copy of the description](http://www.hmilch.net/downloads/cli_format.html)
- [3D Converter: list of formats](http://3dconverter.synology.me/3doc/formats-f.htm)

## Samples

From slice2mesh, all of the text kind:

- [`torus_coarse.cli`](https://github.com/mlivesu/slice2mesh/raw/22410198c29649b8983cac7c48a3ac729eea7554/data/torus_coarse.cli) (11,950 bytes)
- [`T_supported.cli`](https://github.com/mlivesu/slice2mesh/raw/22410198c29649b8983cac7c48a3ac729eea7554/data/T_supported.cli) (15,926 bytes)
- [`torus_dense.cli`](https://github.com/mlivesu/slice2mesh/raw/22410198c29649b8983cac7c48a3ac729eea7554/data/torus_dense.cli) (23,873 bytes)
- [`joint_l0.02.cli`](https://github.com/mlivesu/slice2mesh/raw/22410198c29649b8983cac7c48a3ac729eea7554/data/joint_l0.02.cli) (51,625 bytes)

## Original software

None recorded yet.

## Related formats

- [3D Systems SLC](../0-9/3d-systems-slc.md): layers for the machines of 3D Systems

## Technical specification

**Header.** A command starts with `$$`; its values follow after `/`, with commas between them.

| Command | Meaning |
|---|---|
| `$$HEADERSTART` | start |
| `$$BINARY` or `$$ASCII` | how the layers are stored |
| `$$UNITS/u` | length of one unit in millimetres |
| `$$VERSION/v` | version times 100: 200 is 2.00 |
| `$$DATE/d` | day, month and year, two digits each |
| `$$DIMENSION/x1,y1,z1,x2,y2,z2` | the box around the part |
| `$$LAYERS/n` | number of layers |
| `$$ALIGN` | binary data starts at multiples of 32 bits |
| `$$LABEL/id,text` | name of the part with this number |
| `$$USERDATA/uid,len,data` | anything a program wants to add |
| `$$HEADEREND` | end |

Comments stand between two `//`.

**Layers as text.** The part stands between `$$GEOMETRYSTART` and `$$GEOMETRYEND`.

| Command | Meaning |
|---|---|
| `$$LAYER/z` | a new layer; z is its upper side |
| `$$POLYLINE/id,dir,n,x1,y1,...` | an outline with n points |
| `$$HATCHES/id,n,x1,y1,x2,y2,...` | n separate lines, each with start and end |

`dir` is 0 for a clockwise outline, which goes round a hole, 1 for a counter-clockwise one round the outside, and 2 for an open line. Layers follow each other upwards.

**Layers in binary.** The data starts right after `$$HEADEREND`. Each command is a 16-bit number and the lowest byte comes first.

| Number | Command | Values |
|---|---|---|
| 127 | layer, long | z as a float |
| 128 | layer, short | z as a 16-bit whole number |
| 129 | outline, short | id, dir, n and points, all 16 bits |
| 130 | outline, long | id, dir and n as 32-bit whole numbers, points as floats |
| 131 | hatches, short | id, n and points, all 16 bits |
| 132 | hatches, long | id and n as 32-bit whole numbers, points as floats |

All coordinates have to be multiplied by the units.

## Open questions and notes

The example in the description has the date 7 April 1993. The page itself has been on the web since September 1994. When the format was agreed isn't known.

## Sources

- Date: [Common Layer Interface (CLI), version 2.0, a copy of the description](http://www.hmilch.net/downloads/cli_format.html). Its appendix names the CLI Development Group
- [3D Converter: list of formats](http://3dconverter.synology.me/3doc/formats-f.htm)
- [slice2mesh](https://github.com/mlivesu/slice2mesh/tree/22410198c29649b8983cac7c48a3ac729eea7554)
- [CommonLayerInterfaceLibrary](https://github.com/princetn/CommonLayerInterfaceLibrary/tree/1bb93a664fde7d9e2abe14c3f00e6a91cb86e6aa)
