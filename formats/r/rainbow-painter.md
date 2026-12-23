---
id: rainbow-painter
name: "Rainbow Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["rp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Rainbow Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rainbowPainter"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Rainbow Painter

Pictures from Rainbow Painter, a painting program for the Commodore 64 from 1984. They have 160×200 wide pixels and 16 colours.

## How to recognise it

There is no signature. The file is exactly 10,242 bytes long. The extension is `.rp`.

Names other tools give it: `Rainbow Painter :rp:`.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| view64 | decodes the picture |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found on the file.

## Samples

- [dexvert samples: rainbowPainter](https://sembiance.com/fileFormatSamples/image/rainbowPainter/)

## Original software

- [Rainbow Painter](https://csdb.dk/release/?id=100759), at CSDb. The site does not allow automatic visits, so the link was not checked.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same kind of picture in another order

## Technical specification

From RECOIL's source. The first two bytes are the address in memory. Three areas follow:

| Byte | What it is |
|---|---|
| 2 | two colours for each square |
| 1026 | the pixels, 2 bits each |
| 9218 | the third colour for each square |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Rainbow_Painter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Rainbow_Painter), CC0
- [dexvert: `src/format/image/rainbowPainter.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rainbowPainter.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 385
