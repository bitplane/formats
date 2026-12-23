---
id: mcpainter
name: "McPainter"
also_known_as: []
kinds: ["raster"]
extensions: ["mcp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["McMaster (SSG)"]
first_released: "~2001"
date_basis: "sourced; its own page says 2001-2002, and the way it shows colours dates from 1998"
registry_ids:
  just_solve: "McPainter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mcPainter"]
opened_by: "open tool"
status: researched
needs: []
---

# McPainter

Pictures from McPainter, a drawing program for 8-bit Atari computers. It shows two pictures in turn very quickly, so that the eye sees 16 colours at 160×200.

## How to recognise it

Files are exactly 16,008 bytes long and have no signature. The extension is `.mcp`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 0.4 beta | 2001 to 2002 | | [McPainter page](https://east.atari8.info/mcp/index.htm) |
| 0.42 | not found | | [Atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=McPainter#McPainter) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture by mixing the two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: mcPainter](https://sembiance.com/fileFormatSamples/image/mcPainter/)

## Original software

- [McPainter 0.4 beta](https://east.atari8.info/mcp/index.htm), on its author's page: comes with converters from BMP and INP
- [McPainter 0.42](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=McPainter#McPainter)

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Two frames of 160×200 pixels, two bits each (8,000 bytes per frame), then two sets of four colours. The even and odd rows use different sets, and the second frame swaps them.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/McPainter), CC0
- [recoil: `recoil.fu` line 17576](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17576)
- Date: [McPainter page](https://east.atari8.info/mcp/index.htm)
