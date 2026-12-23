---
id: cgbi
name: "CgBI"
also_known_as: ["iOS optimized PNG"]
kinds: ["raster"]
extensions: ["png"]
mime_types: []
platforms: ["iOS"]
developers: ["Apple"]
first_released: "2007"
date_basis: "sourced"
registry_ids:
  just_solve: "CgBI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iOSOptimizedPNG"]
opened_by: "open tool"
status: researched
needs: ["versions", "original software"]
---

# CgBI

A changed form of [PNG](../p/png.md) made by Apple for the iPhone. Apple's tools change the PNG pictures of a program into it, so that the phone can show them faster. Normal PNG readers can't open it.

## How to recognise it

Files begin with the standard 8-byte [PNG signature](../p/png.md). A private "CgBI" chunk appears before the "IHDR" chunk. Usually or always, ASCII "`CgBI`" appears at offset 12.

Names other tools give it: `iOS optimized PNG bitmap`, `Portable Network Graphics (Apple variant)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| stb_image (C, public domain or MIT) | decodes the picture: undoes Apple's changes; cited by PNGCrushCS as its reference |
| pngdefry, Farbfeld Utilities pngff (C) | decodes the picture: by the wiki |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; from stb_image and other open readers; no outside check claimed |
| XnView | separate converter |
| deark (C, open source) | partial: recognises it and unpacks the data without the zlib header; whether it corrects the colours was not checked |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- <https://github.com/briancollins/PNGNormalizer> (C)
- <https://github.com/jongwook/libpng> (libpng patch)
- <https://github.com/jakubknejzlik/cgbi-to-png> (CoffeeScript)
- <https://github.com/swcai/iphone-png-normalizer> (Ruby)

## Documentation

- [stb_image](https://github.com/nothings/stb/blob/master/stb_image.h), section "iPhone PNG support"

### More links

- [pngdefry](http://www.jongware.com/pngdefry.html) (C) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: iOSOptimizedPNG](https://sembiance.com/fileFormatSamples/image/iOSOptimizedPNG/)

## Original software

- [Pincrush](https://www.howett.net/projects/pincrush/): a program that writes the format

## Related formats

- [PNG](../p/png.md): the format it is based on

## Technical specification

From the source of stb_image and deark. The file is built like a PNG file, with these differences:

- A part named `CgBI` comes first, before `IHDR`.
- The packed data has no zlib header.
- The colours are stored as blue, green, red.
- Colours have already been multiplied by the transparency, so half-clear pixels are darker.

## Open questions and notes

- The page that the wiki used for the layout, on iphonedevwiki.net, is gone. The address now leads to an unrelated site.

## Sources

- Date: <https://en.wikipedia.org/wiki/IOS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CgBI), CC0
- <https://github.com/nothings/stb>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Cgbi`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Cgbi)
- [dexvert: `src/format/image/iOSOptimizedPNG.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/iOSOptimizedPNG.js)
- [deark: `modules/png.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/png.c)
- [stb_image](https://github.com/nothings/stb/blob/master/stb_image.h)
