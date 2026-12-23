---
id: lightwork-image
name: "LightWork Image"
also_known_as: []
kinds: ["raster"]
extensions: ["lwi"]
mime_types: []
platforms: []
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "LightWork Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lightWorkImage"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# LightWork Image

LightWork Image (.lwi) is a raster graphics format. It is apparently a CAD-related format associated with the software company Lightwork Design Ltd.

The distinction, if any, between the words "LightWork", "Lightwork", "LightWorks", and "Lightworks" is undetermined.

## How to recognise it

LWI files apparently begin with the byte `0x18`, followed by ASCII text "`Copyright_lightWork_Design_Limited:LightWorkImage`".

Names other tools give it: `LightWork Image bitmap`, `Light Work Image :lwi:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: unknown header fields refused |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

### More links

- [Lightwork Design Ltd.](https://en.wikipedia.org/wiki/Lightwork_Design_Ltd.)

## Samples

- [Chip 2002-11 CD-ROM](https://archive.org/details/czchip200211cd) → Chip_2002-11_cd1.bin → firmy/protea/Instalace/IntelliCAD/3.2.0002-cz/data1.cab → LightWork/Render/Textures → .../*.lwi
- [Personal Computer World (March 2008)](https://archive.org/details/pcwmar-08) → Bin/Data1.cab → *.lwi
- [dexvert samples: lightWorkImage](https://sembiance.com/fileFormatSamples/image/lightWorkImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LightWork_Image), CC0
- [wuimg: `src/lib/lwi.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/lwi.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 249
