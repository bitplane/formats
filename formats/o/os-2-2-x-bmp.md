---
id: os-2-2-x-bmp
name: "OS/2 2.x BMP (Huffman 1D, RLE24)"
also_known_as: []
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["OS/2"]
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# OS/2 2.x BMP (Huffman 1D, RLE24)

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | decodes the picture: decodes both OS/2 Huffman 1D and RLE24 bitmaps |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://www.xnview.com/en/nconvert/>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- wuimg recognises OS/2 Huffman but refuses it ("Huffman compression not supported")

## Sources

- Date: no source
- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 303
- [wuimg: `src/lib/dib.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/dib.c)
