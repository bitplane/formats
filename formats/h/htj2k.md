---
id: htj2k
name: "HTJ2K"
also_known_as: []
kinds: ["raster"]
extensions: ["jph", "jhc"]
mime_types: ["image/jph", "image/jphc"]
platforms: []
developers: ["Joint Photographic Experts Group"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: "HTJ2K"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# HTJ2K

High throughput JPEG 2000 (HTJ2K) (source: <https://htj2k.com/)> (source: <https://www.htj2k.com/wp-content/uploads/white-paper.pdf)> is a updated standard which speeds up encoding by an order of magnitude (source: <https://jpeg.org/jpeg2000/htj2k.html)>.

## How to recognise it

The extension is `.jph` and the MIME type `image/jph`. The file begins like a [JP2](../j/jp2.md) file. The bare codestream has the extension `.jhc`, the type `image/jphc` and begins with `FF 4F FF 51`, like other [JPEG 2000 codestreams](../j/jpeg-2000-codestream.md).

## Versions and variants

One edition was found: ISO/IEC 15444-15 of 2019, the same text as ITU-T T.814.

## What opens it

| Program | What it does |
|---|---|
| [OpenJPH](https://github.com/aous72/OpenJPH) | reads and writes |
| [OpenHTJ2K](https://github.com/osamu620/OpenHTJ2K) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Library of Congress: JPH](https://www.loc.gov/preservation/digital/formats/fdd/fdd000566.shtml)
- [htj2k.com](https://htj2k.com/), with a [white paper](https://www.htj2k.com/wp-content/uploads/white-paper.pdf)
- [ITU-T T.814](https://www.itu.int/rec/dologin_pub.asp?lang=e&id=T-REC-T.814-201906-I!!PDF-E&type=items): the standard (June 2019)

## Samples

None recorded yet.

## Original software

- [OpenJPH](https://github.com/aous72/OpenJPH), open source; writes the format

## Related formats

- [JP2](../j/jp2.md): the file structure
- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): the picture data

## Technical specification

What the ArchiveTeam wiki says:

### Format Information

JPH files are based on the [Boxes/atoms format](https://fileformats.archiveteam.org/wiki/Boxes/atoms_format) like [JP2](../j/jp2.md), you can find the specifications [here](https://www.itu.int/rec/dologin_pub.asp?lang=e&id=T-REC-T.814-201906-I!!PDF-E&type=items)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.loc.gov/preservation/digital/formats/fdd/fdd000566.shtml>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HTJ2K), CC0
- <https://github.com/aous72/OpenJPH>
- <https://github.com/osamu620/OpenHTJ2K>
- [Library of Congress: JPH](https://www.loc.gov/preservation/digital/formats/fdd/fdd000566.shtml)
- [IANA: image/jphc](https://www.iana.org/assignments/media-types/image/jphc)
