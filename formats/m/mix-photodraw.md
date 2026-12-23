---
id: mix-photodraw
name: "MIX (PhotoDraw)"
also_known_as: []
kinds: ["raster"]
extensions: ["mix"]
mime_types: ["image/vnd.mix"]
platforms: []
developers: ["Microsoft"]
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "MIX (PhotoDraw)"
  pronom: ["fmt/594"]
  wikidata: []
  loc: []
  dexvert: ["photoDraw"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# MIX (PhotoDraw)

MIX is a proprietary vector and raster image format associated with Microsoft's PhotoDraw (a.k.a. PhotoDraw 2000) graphics software. PhotoDraw was the successor to [Microsoft Image Composer](https://fileformats.archiveteam.org/wiki/Microsoft_Image_Composer).

It is based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. It is related to [Picture It! MIX format](../m/mix-picture-it.md), but is not identical to it.

## How to recognise it

Names other tools give it: `Microsoft PhotoDraw drawing`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft PhotoDraw | 1.0 | [fmt/594](https://pronom.nationalarchives.gov.uk/fmt/594) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark | preview only |
| photoDraw (run by dexvert, win7) | original program |
| PhotoDraw, and Digital Image Starter (pi.exe) | original program: Microsoft Q&A answer; layers need these programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) (thumbnail only)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) can display the thumbnail image inside a .mix file

## Documentation

- Notes: none found; XnView's author calls it a closed format

### More links

- [Microsoft PhotoDraw](https://en.wikipedia.org/wiki/Microsoft_PhotoDraw)

## Samples

- Various MIX files found on the web: <http://www.dominiquewalter.com/images/>, <http://www.noelcoward.net/archive/tenchimneys/kspics/>, <http://www.tamu.edu/faculty/takashi/psyc689/Stroop%20effect/>, <http://people.clarkson.edu/projects/reu../public_html/archives/2002/Montreal/>
- [dexvert samples: photoDraw](https://sembiance.com/fileFormatSamples/image/photoDraw/)

## Original software

- PhotoDraw 2000 version 2 (1999); Windows 32-bit; full program
- Where: Microsoft PhotoDraw 2000 Version 2, Disc 2 on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- dexvert batch-saves these through PhotoDraw 2000 version 2, so comparison pictures can be made

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIX_(PhotoDraw)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIX_(PhotoDraw)), CC0
- [deark: `formats.txt`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt): cfb module only extracts thumbnails and embedded images
- [dexvert: `src/format/image/photoDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/photoDraw.js)
- <https://learn.microsoft.com/en-us/answers/questions/2434725/converting-from-*-mix-to-*-jpeg>
- <https://newsgroup.xnview.com/viewtopic.php?p=27650>
- <https://archive.org/details/X05-29858>
