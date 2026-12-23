---
id: nintendo-3ds-ctpk-bflim-bclim
name: "Nintendo 3DS CTPK / BFLIM / BCLIM"
also_known_as: []
kinds: ["texture"]
extensions: ["ctpk", "bflim", "bclim"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: "~2011"
date_basis: "estimate, with a sourced limit of >=2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Nintendo 3DS CTPK / BFLIM / BCLIM

Pictures for games on the Nintendo 3DS. `CTPK` is a container for several textures. `BCLIM` holds one picture for a menu or screen layout, and `BFLIM` is a relative of it.

## How to recognise it

| Extension | Signature |
|---|---|
| `.ctpk` | begins with `CTPK` |
| `.bclim` | has `CLIM` and `imag`, in a header behind the picture |
| `.bflim` | not looked up |

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [bclimtool](https://github.com/dnasdw/bclimtool) | turns `.bclim` into PNG and PNG into `.bclim` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CTPK](https://www.3dbrew.org/wiki/CTPK), 3dbrew
- No page was found for BCLIM or BFLIM that could be read. The Mario Kart 8 wiki, which may have one, refuses automatic visits

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md), [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): textures on other Nintendo consoles

## Technical specification

**CTPK**, from 3dbrew: the text `CTPK`, a number that may be the version, the number of textures, then where the picture data, the name table and the other parts begin. For each texture there are 32 bytes with its name, size, format, width, height and kind (flat or cube).

**BCLIM**, from bclimtool's source: the header has the text `CLIM`, the byte order, a version and the size of the file. A block `imag` follows with the width, the height and the format of the pixels. There are 14 formats, from 4 bits of grey to 32 bits of colour, and the packed formats ETC1 and ETC1 with alpha.

## Open questions and notes

- Three formats share this page. The date is a guess from the year of the console, 2011.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_3DS>
- <https://github.com/dnasdw/bclimtool>
- <https://www.3dbrew.org/wiki/CTPK>
- [bclimtool: `bclim.h`](https://github.com/dnasdw/bclimtool/blob/master/src/bclim.h)
