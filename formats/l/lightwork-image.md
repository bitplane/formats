---
id: lightwork-image
name: "LightWork Image"
also_known_as: ["LWI"]
kinds: ["raster"]
extensions: ["lwi"]
mime_types: []
platforms: []
developers: ["Lightwork Design"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1992"
registry_ids:
  just_solve: "LightWork Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lightWorkImage"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# LightWork Image

A picture file by Lightwork Design, a company in Sheffield founded in 1989 that makes 3D rendering software for other programs. IntelliCAD came with textures in this format.

## How to recognise it

LWI files apparently begin with the byte `0x18`, followed by ASCII text "`Copyright_lightWork_Design_Limited:LightWorkImage`".

Names other tools give it: `LightWork Image bitmap`, `Light Work Image :lwi:`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture; refuses files with header fields it doesn't know |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No maker's document was found. The layout comes from [wuimg's source](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/lwi.c).

## Samples

- [Chip 2002-11 CD-ROM](https://archive.org/details/czchip200211cd) → Chip_2002-11_cd1.bin → firmy/protea/Instalace/IntelliCAD/3.2.0002-cz/data1.cab → LightWork/Render/Textures → .../*.lwi
- [Personal Computer World (March 2008)](https://archive.org/details/pcwmar-08) → Bin/Data1.cab → *.lwi
- [dexvert samples: lightWorkImage](https://sembiance.com/fileFormatSamples/image/lightWorkImage/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From wuimg; numbers are big-endian. After the signature text comes a list of fields, each with a type byte and a length byte: the tool, the source, the author, the copyright and the date, all as text. The picture field has the width and height, 4 bytes each. The pixels follow in red, green and blue, 8 bits each, packed with run lengths.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LightWork_Image), CC0
- [wuimg: `src/lib/lwi.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/lwi.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 249
- <https://en.wikipedia.org/wiki/Lightwork_Design_Ltd.>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
