---
id: mix-photodraw
name: "MIX (PhotoDraw)"
also_known_as: []
kinds: ["raster"]
extensions: ["mix"]
mime_types: ["image/vnd.mix"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: "MIX (PhotoDraw)"
  pronom: ["fmt/594"]
  wikidata: []
  loc: []
  dexvert: ["photoDraw"]
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "reverse engineering"]
---

# MIX (PhotoDraw)

Pictures from Microsoft PhotoDraw, a program for drawing and photo editing that came with some editions of Office 2000. It took the place of [Microsoft Image Composer](../m/microsoft-image-composer.md). Files can mix shapes, text and photos.

## How to recognise it

It is an [OLE2](https://en.wikipedia.org/wiki/Compound_File_Binary_Format) file and begins with `D0 CF 11 E0 A1 B1 1A E1`, like old Word files. The extension is `.mix`, the same as for [Picture It!](../m/mix-picture-it.md), whose files are different.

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
| Microsoft PhotoDraw | the original program |
| [deark](https://entropymine.com/deark/) | takes out the small preview only |

According to Wikipedia, only PhotoDraw can open the files with everything in them. An answer on a [Microsoft forum](https://learn.microsoft.com/en-us/answers/questions/2434725/converting-from-*-mix-to-*-jpeg) says that Microsoft Digital Image Starter can help too.

## Documentation

None found for the file format.

- [Microsoft PhotoDraw on Wikipedia](https://en.wikipedia.org/wiki/Microsoft_PhotoDraw)

## Samples

- Various MIX files found on the web: <http://www.dominiquewalter.com/images/>, <http://www.noelcoward.net/archive/tenchimneys/kspics/> ([archived copy](https://web.archive.org/web/20151028174555/http://www.noelcoward.net/archive/tenchimneys/kspics/)), <http://www.tamu.edu/faculty/takashi/psyc689/Stroop%20effect/>, <http://people.clarkson.edu/projects/reu../public_html/archives/2002/Montreal/>
- [dexvert samples: photoDraw](https://sembiance.com/fileFormatSamples/image/photoDraw/)

## Original software

- [Microsoft PhotoDraw 2000 Version 2, disc 2](https://archive.org/details/X05-29858) on archive.org: writes the format

## Related formats

- [MIX (Picture It!)](../m/mix-picture-it.md): another format with the same extension
- [Microsoft Image Composer](../m/microsoft-image-composer.md): the program before it

## Technical specification

Not written yet.

## Open questions and notes

- dexvert runs PhotoDraw 2000 Version 2 to convert these files, so pictures for comparison can be made.
- Wikipedia says that PhotoDraw was announced in September 1998. The ArchiveTeam wiki gives 1999 for the format.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIX_(PhotoDraw)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIX_(PhotoDraw)), CC0
- [deark: `formats.txt`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt): cfb module only extracts thumbnails and embedded images
- [dexvert: `src/format/image/photoDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/photoDraw.js)
- <https://learn.microsoft.com/en-us/answers/questions/2434725/converting-from-*-mix-to-*-jpeg>
- <https://newsgroup.xnview.com/viewtopic.php?p=27650>
- <https://archive.org/details/X05-29858>
