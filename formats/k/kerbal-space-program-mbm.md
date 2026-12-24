---
id: kerbal-space-program-mbm
name: "Kerbal Space Program MBM"
also_known_as: []
kinds: ["texture"]
extensions: ["mbm"]
mime_types: []
platforms: []
developers: ["Squad"]
first_released: "2011"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Kerbal Space Program MBM

MBM is the texture format of Kerbal Space Program, the space flight game by Squad first released in June 2011. Mods for the game use it too.

## How to recognise it

Files begin with `03 4B 53 50`: a length byte and the letters `KSP`.

## Versions and variants

Only one layout is known. Pixels have 24 or 32 bits.

## What opens it

| Program | What it does |
|---|---|
| [pillow-mbm](https://pypi.org/project/pillow-mbm/) (Python) | reads 24-bit and 32-bit files and converts them; does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No published description was found. pillow-mbm's [source](https://github.com/drewcassidy/pillow-mbm/blob/1ed015c003cc3e6e9c8f83be10b92d730b855f59/pillow_mbm/__init__.py) is short and shows the header.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [EPOC MBM](../e/epoc-mbm.md): a different format with the same extension

## Technical specification

Little-endian:

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | `03`, `KSP` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | skipped by the reader; meaning not given |
| 16 | 4 | bits per pixel: 24 or 32 |
| 20 | | raw pixels, red, green, blue and, for 32 bits, alpha |

There is no compression. pillow-mbm takes the first row in the file as the top one. Its command can flip the result, which suggests that the rows really run from bottom to top.

## Open questions and notes

- What the four bytes at offset 12 mean is unknown to us.

## Sources

- Date: <https://en.wikipedia.org/wiki/Kerbal_Space_Program>
- [pillow-mbm source](https://github.com/drewcassidy/pillow-mbm/blob/1ed015c003cc3e6e9c8f83be10b92d730b855f59/pillow_mbm/__init__.py)
- <https://pypi.org/project/pillow-mbm/>
