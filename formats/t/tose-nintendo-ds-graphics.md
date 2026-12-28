---
id: tose-nintendo-ds-graphics
name: "Tose graphics for the Nintendo DS (NCG, NCL, NSC)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Tose"]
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
needs: ["extension", "original software", "date", "samples", "second reader"]
---

# Tose graphics for the Nintendo DS (NCG, NCL, NSC)

Tiles, colours and tile maps in Nintendo DS games of the studio Tose, which made games for other firms.

## How to recognise it

The first four bytes are `NCG`, `NCL` or `NSC` and a zero. The files of Nintendo's own editor have the same extensions but four letters at the start: `NCCG`, `NCCL` and `NCSC`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c) (Windows, C) | opens and writes all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

Not found. It is not known which games of Tose use this layout. archive.org was searched for the maker.

## Related formats

- [NITRO-CHARACTER files (NCG, NCL, NSC, NCE)](../n/nintendo-ds-nccg.md): files with the same letters from Nintendo
- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md)

## Technical specification

Numbers have the low byte first.

- **`NCG`**: number of tiles at 4 (2 bytes), tiles of 8×8 pixels at 8. The length of the file tells whether they have 4 or 8 bits.
- **`NCL`**: number of colours at 4 (4 bytes), colours with 2 bytes each at 8.
- **`NSC`**: number of entries at 4 (2 bytes), kind at 6 (0 ordinary, 1 for a screen that can be turned, with entries of 1 byte, 2 the same with entries of 2 bytes), width and height in tiles at 8 and 9 (1 byte each), number of the empty tile at 10 (2 bytes), entries at 12. They run straight over the whole width.

## Open questions and notes

- Still to find: the games that used it

## Sources

- Date: no source
- [Wikipedia: Tose (company)](https://en.wikipedia.org/wiki/Tose_%28company%29): work for other firms
- [NitroPaint: `NitroPalette.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroPalette.c)
- [NitroPaint: `NitroScreen.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroScreen.c)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
