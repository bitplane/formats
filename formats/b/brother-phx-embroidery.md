---
id: brother-phx-embroidery
name: "Brother PHX embroidery"
also_known_as: ["PHX"]
kinds: ["vector"]
extensions: ["phx"]
mime_types: []
platforms: []
developers: ["Brother"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Brother PHX embroidery

A stitch file for Brother's embroidery machines. Brother's program Design Database Transfer can send it to a machine, together with PES, PHC, DST and PEN files. By the name and by what is known of its layout it is close to [PHC](../b/brother-phc-embroidery.md), but holds its colours as red, green and blue.

## How to recognise it

By the one open reader, the file starts with `#PHX` and a version in four digits, `0200`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Design Database Transfer](https://support.brother.com/g/s/hf/pcapp_info/ddt/en/index.html?app=0) (Brother) | sends it to the machine |
| [oxideav-embroidery](https://github.com/OxideAV/oxideav-embroidery) (Rust, MIT) | reads; never tried on a real file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no description from Brother. The layout here comes from the source of one reader. Its author says that it was worked out only from the maker's own reader, and that no real file was at hand to check it. The project's commits say they were written together with an AI, Claude. So this is weak evidence.

- [`phx.rs`](https://github.com/OxideAV/oxideav-embroidery/blob/4b4dbbad73073868f62868b9919a843290fc3123/src/phx.rs)

## Samples

None recorded yet.

## Original software

- [Design Database Transfer](https://support.brother.com/g/s/hf/pcapp_info/ddt/en/index.html?app=0), Brother's program for Windows 8.1 to 11, which shows these files and sends them to a machine. The page has a button for the installer; its address refuses automated readers

It was not opened for this page.

## Related formats

- [Brother PHC embroidery](../b/brother-phc-embroidery.md)
- [Brother / Embrid PES](../b/brother-embrid-pes.md): Brother's main format, with the same stitch code

## Technical specification

Not checked against a real file; see above. Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `#PHX` |
| 4 | 4 | version, `0200` as text |
| 8 | 4 | not known |
| 12 | 36 | passed over; perhaps a copyright text, as in PHC |
| 48 | 4 | not known |
| 52 | 12 | three 32-bit numbers, the first two of them offsets |
| 64 | 4 | where the small pictures start |
| 68 | 8 | four 16-bit numbers with a sign: measures of the design |
| 76 | 2 | number of colours |
| 78 | 8 each | colours: 2 bytes, a 16-bit number, red, green, blue, 1 byte |

**Small pictures.** 8 bytes to pass over, the width and the height in 2 bytes each, then one picture for each colour with one bit for each pixel. The pictures follow each other without a gap, so only the last is filled up to a whole byte.

**The rest** is in blocks named `#EMB`, `#GRP`, `#PTN` and `#VAR`. `#VAR` has the offset of the stitches, which are in the PEC code of PES files.

## Open questions and notes

- Whether the first number in a block is its length isn't settled, nor from where the offset in `#VAR` is counted. The reader tries several ways.

## Sources

- Date: no source
- [Brother: Design Database Transfer](https://support.brother.com/g/s/hf/pcapp_info/ddt/en/index.html?app=0)
- [oxideav-embroidery: `phx.rs`](https://github.com/OxideAV/oxideav-embroidery/blob/4b4dbbad73073868f62868b9919a843290fc3123/src/phx.rs)
