---
id: qdv-giffer
name: "QDV (Giffer)"
also_known_as: ["QDV (Random Dot Software)"]
kinds: ["raster"]
extensions: ["qdv"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Steve Blackstock"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "QDV (Giffer)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gifferQDV"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# QDV (Giffer)

Pictures with up to 256 colours from Giffer, a picture viewer for the Macintosh by Steve Blackstock. The author wrote that people would normally not need it.

## How to recognise it

There is no signature. The extension is `.qdv`.

Names other tools give it: `deark: qdv`, `Qdv :qdv:`.

## Versions and variants

Only one is known. XnView lists it as "Qdv (Random Dot Software)". PNGCrushCS, whose author checked its reader against XnView's, gives the same layout as deark, so this is one format. Nothing was found about a company called Random Dot Software.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture; its source warns that it is based on reverse engineering and may be wrong |
| wuimg | decodes the picture |
| XnView | in its format list, as "Qdv (Random Dot Software)" |
| Konvertor | used by dexvert to convert |
| Image Alchemy (DOS) | used by dexvert to convert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found, except what the program's own text says.

## Samples

- [dexvert samples: gifferQDV](https://sembiance.com/fileFormatSamples/image/gifferQDV/)

## Original software

Giffer for the Macintosh. The wiki names it as software for this format:

- [GIFER112.CPT](http://cd.textfiles.com/garbo/MAC/GIF/GIFER112.CPT)
- [GIFFER.HQX](http://cd.textfiles.com/gifsgalore/VIEWERS/MAC/GIFFER.HQX)
- [GIFFER.SEA](http://cd.textfiles.com/bestofbus/VIEWERS/MACVIEW/GIFFER.SEA)
- [GIFFER.SIT](http://cd.textfiles.com/carousel344/MACTOSH/APPL/GIFFER.SIT)

## Related formats

None recorded yet.

## Technical specification

From deark's source:

- the width and the height, 2 bytes each, big-endian
- the number of colours less 1, one byte
- the palette, 3 bytes for each colour
- the pixels, one byte each, not packed

## Open questions and notes

- Other programs are also called Giffer: [one by Taber Buhl](https://itunes.apple.com/us/app/giffer-animated-gif-maker-app/id416952536) and [one by Eric Gisin](http://cd.textfiles.com/crawlycrypt2/graphics/giffer/).
- The ArchiveTeam wiki guesses that the name has to do with random dot stereograms, pictures that seem to have depth. No proof was found.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/QDV_(Giffer)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QDV_(Giffer)), CC0
- [dexvert: `src/format/image/gifferQDV.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gifferQDV.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 378
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QDV_(Random_Dot_Software)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [NConvert's format list](https://www.xnview.com/en/nconvert/)
- [PNGCrushCS: `Formats/QdvImage/QdvImageFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/QdvImage/QdvImageFile.cs)
