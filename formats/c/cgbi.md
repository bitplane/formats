---
id: cgbi
name: "CgBI"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: []
platforms: []
developers: []
first_released: "2007"
date_basis: "sourced"
registry_ids:
  just_solve: "CgBI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iOSOptimizedPNG"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# CgBI

CgBI is the informal name of a [PNG](../p/png.md)-like image file format developed by Apple. It is also called iOS optimized PNG, and other similar names.

It is not compatible with PNG. PNG decoders that don't support it should fail completely, due to an unknown "critical chunk".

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

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities): pngff
- [pngdefry](http://www.jongware.com/pngdefry.html) (C)
- <https://github.com/briancollins/PNGNormalizer> (C)
- <https://github.com/jongwook/libpng> (libpng patch)
- <https://github.com/jakubknejzlik/cgbi-to-png> (CoffeeScript)
- <https://github.com/swcai/iphone-png-normalizer> (Ruby)
- [Pincrush](http://howett.net/pincrush/) (encoder)

## Documentation

### More links

- <http://iphonedevwiki.net/index.php/CgBI_file_format>

## Samples

- [dexvert samples: iOSOptimizedPNG](https://sembiance.com/fileFormatSamples/image/iOSOptimizedPNG/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/IOS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CgBI), CC0
- <https://github.com/nothings/stb>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Cgbi`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Cgbi)
- [dexvert: `src/format/image/iOSOptimizedPNG.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/iOSOptimizedPNG.js)
- [deark: `modules/png.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/png.c)
