---
id: inshape-iim
name: "InShape IIM"
also_known_as: []
kinds: ["raster"]
extensions: ["iim"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "InShape IIM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iim"]
opened_by: "open tool"
status: researched
needs: []
---

# InShape IIM

InShape IIM is a raster graphics format associated with the InShape 3D modeling software for Atari TT and Falcon computers.

## How to recognise it

IIM files apparently begin with the ASCII signature "`IS_IMAGE`".

Names other tools give it: `InShape IIM bitmap`, `deark: iim`, `Inshape :iim:`.

## Versions and variants

| Type | Picture | Source |
|---|---|---|
| 0 | black and white | AtariForumWiki |
| 1 | 256 greys | AtariForumWiki |
| 4 | 24 bits | AtariForumWiki |
| 5 | 32 bits, with transparency | AtariForumWiki |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| deark | decodes the picture |
| wuimg | decodes the picture |
| XnView | named in its format list, depth unknown |
| Konvertor, Rest7 Online Image Converter | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: InShape](https://temlib.org/AtariForumWiki/index.php/InShape_file_format)

## Samples

- <http://cd.textfiles.com/crawlycrypt2/crm_demo/inshape/is_d100a/> → *.iim
- [dexvert samples: iim](https://sembiance.com/fileFormatSamples/image/iim/)

## Original software

- InShape, Atari TT and Falcon; a demo is at [cd.textfiles.com](http://cd.textfiles.com/crawlycrypt2/crm_demo/inshape/)

## Related formats

None recorded yet.

## Technical specification

From the AtariForumWiki: big-endian. `IS_IMAGE`, the type, the bits per pixel (sometimes wrong), the width and the height (2 bytes each). The plain pixels start at offset 16.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/InShape_IIM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/InShape_IIM), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 377
- [dexvert: `src/format/image/iim.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/iim.js)
- [recoil: `recoil.fu` line 14613](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14613)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 212
- [AtariForumWiki: InShape](https://temlib.org/AtariForumWiki/index.php/InShape_file_format)
