---
id: canvas-atari
name: "Canvas (Atari)"
also_known_as: []
kinds: ["raster"]
extensions: ["cpt", "ful", "cnv", "img", "pal", "hbl"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Canvas (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["canvasAtari"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Canvas (Atari)

Canvas is a graphics application for Atari ST computers. It has several associated graphics file formats, including:
- Compact Picture Format (.CPT)
- Compact Picture Format Hue Balance info? (.HBL)
- FullPic Picture Format (.FUL)
- Canvas Picture Format (.CNV)
- IMG Picture Format (.IMG)
- Palette Format (.PAL)

`.cpt` can be converted on their own. If a corresponding .hbl file is present, then additional information in the .hbl file produces a picture with better colors.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: raster kinds .ful and .cpt with the .hbl file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL) (.CPT format)
- [Canvas v1.17](http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/)

## Documentation

- [Canvas v1.17 manual](http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/manual.txt), "File Formats" section
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)

## Samples

- <http://cd.textfiles.com/crawlycrypt1/graphics/canvas17/_picture/>
- [dexvert samples: canvasAtari](https://sembiance.com/fileFormatSamples/image/canvasAtari/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Canvas_(Atari)), CC0
- [recoil: `recoil.fu` line 13496](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13496)
