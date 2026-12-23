---
id: atari-8-bit-rastaconverter
name: "Atari 8-bit RastaConverter"
also_known_as: ["RP"]
kinds: ["raster"]
extensions: ["mic", "pmg", "rp", "rp.ini"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["ilmenit"]
first_released: "~2011"
date_basis: "estimate, with a sourced limit of <=2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Atari 8-bit RastaConverter

A picture made by RastaConverter, a program that turns modern pictures into ones an Atari 8-bit computer can show. It uses many colours by changing them while each line is drawn. A picture is a set of files that belong together.

## How to recognise it

Look for files with the same name and the extensions `.mic`, `.pmg`, `.rp` and `.rp.ini`. A `.mic` file alone is also a common Atari picture of 4 colours.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: reads the .rp program of each line and the .pmg sprites beside the .mic |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RastaConverter](https://github.com/ilmenit/RastaConverter), the program, its source and its help text
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMic`, `RastaStream`

## Samples

None recorded yet.

## Original software

- [RastaConverter](https://github.com/ilmenit/RastaConverter), open source, for today's computers; it writes these files

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source and the program's own text.

| File | Content |
|---|---|
| `.mic` | the picture, two bits per pixel, 40 bytes per row, up to 240 rows |
| `.pmg` | the sprites, as text for an assembler |
| `.rp` | the program that changes the colours on each row, as text for an assembler |
| `.rp.ini` | the state before the first row, in the same form |

To show the picture, a reader has to act out the small program and count the processor's time.

## Open questions and notes

None recorded yet.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 1.2.0, 2011-12-16)
- [recoil: `recoil.fu` line 16879](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16879)
- [RastaConverter](https://github.com/ilmenit/RastaConverter)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMic`, `RastaStream`
