---
id: brunsli
name: "Brunsli"
also_known_as: ["Brunsli"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Google"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: "Brunsli"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Brunsli

A way to pack a finished JPEG file further, by about 22%, so that the same file comes back byte for byte. Google made it.

## How to recognise it

Not found.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| brunsli (Google) | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Source code at GitHub](https://github.com/google/brunsli)

## Documentation

- [Brunsli](https://github.com/google/brunsli), the source code by Google

## Samples

None recorded yet.

## Original software

- [Brunsli](https://github.com/google/brunsli): a library and programs by Google, open source; they write and read the format

## Related formats

- [JPEG](../j/jpeg.md): what is inside
- [JPEG XL](../j/jpeg-xl.md): can also hold a JPEG file without loss

## Technical specification

From the project's source. The file is a chain of sections with a number and a length: the signature, the header, the JPEG's own extra data, the tables and the picture's values. The values are packed with better methods than those of JPEG; Brotli packs the extra data.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Brunsli>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Brunsli), CC0
- <https://raw.githubusercontent.com/google/brunsli/master/README.md>
- [Brunsli: `constants.h`](https://raw.githubusercontent.com/google/brunsli/master/c/common/constants.h)
