---
id: blazing-paddles
name: "Blazing Paddles"
also_known_as: []
kinds: ["raster"]
extensions: ["pi", "wnd"]
mime_types: []
platforms: ["Commodore 64, Atari 8-bit"]
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Blazing Paddles"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["blazingPaddles", "blazingPaddlesWindow"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Blazing Paddles

Blazing Paddles is a graphics program for the Commodore 64 computer system. It was developed by Michael Darooge and was published in 1984 by Baudville.

## How to recognise it

`.pi` files picture filesare either exactly 10240 or exactly 10242 bytes in length.

`.wnd` files are 'Window' files whcih also contain graphical content.

Names other tools give it: `Blazing Paddles :pi:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: C64 pictures of 10,242 bytes and Atari 8-bit windows of 3,072 bytes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [C64 Blazing Paddles Manual](https://archive.org/details/BlazingPaddles/page/n27/mode/2up)

## Samples

- [dexvert samples: blazingPaddles](https://sembiance.com/fileFormatSamples/image/blazingPaddles/)
- [dexvert samples: blazingPaddlesWindow](https://sembiance.com/fileFormatSamples/image/blazingPaddlesWindow/)
- [dexvert samples: blazingPaddlesFont](https://sembiance.com/fileFormatSamples/font/blazingPaddlesFont/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Blazing_Paddles>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Blazing_Paddles), CC0
- [dexvert: `src/format/image/blazingPaddles.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/blazingPaddles.js)
- [recoil: `recoil.fu` line 10789](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10789)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 72
