---
id: basis-universal
name: "Basis Universal"
also_known_as: ["basisu"]
kinds: ["texture"]
extensions: ["basis"]
mime_types: []
platforms: []
developers: ["Binomial"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Basis Universal

A strongly packed texture for 3D graphics by Binomial. A program turns it into whichever texture format the graphics card at hand understands. Google and Binomial made it open source in 2019.

## How to recognise it

The file starts with `sB` (`73 42`). The extension is `.basis`.

## Versions and variants

The two bytes after the signature hold a version. What changed between the versions was not found. The library has reached version 2.5 and has gained several new kinds of texture data, HDR among them.

## What opens it

| Program | What it does |
|---|---|
| GDAL | decodes the picture: read and write through the Basis Universal library |
| Binomial's own library | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Basis Universal](https://github.com/BinomialLLC/basis_universal), the library with its documentation
- [GDAL: BASISU](https://gdal.org/drivers/raster/basisu.html)

## Samples

None recorded yet.

## Original software

- [Basis Universal](https://github.com/BinomialLLC/basis_universal): the library and the program `basisu`, open source, by Binomial; it writes the format

## Related formats

- [KTX2](../k/ktx2.md): a standard container that can hold the same data

## Technical specification

From the library's own header file. Numbers are little-endian. After the signature come the version (2 bytes), the size of the header (2), a check sum (2), the size of the data (4), its check sum (2), the number of slices and of pictures (3 each) and the kind of texture (1). Each slice is one picture at one size; a list gives its width, height and place in the file. The usual kind stores two shared tables, of colours and of patterns, that all slices refer to.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Google Open Source Blog](https://opensource.googleblog.com/2019/05/google-and-binomial-partner-to-open.html) (22 May 2019)
- [gdal: `doc/source/drivers/raster/basisu.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/basisu.rst)
- [Basis Universal: `basisu_file_headers.h`](https://raw.githubusercontent.com/BinomialLLC/basis_universal/master/transcoder/basisu_file_headers.h)
- [Google Open Source Blog](https://opensource.googleblog.com/2019/05/google-and-binomial-partner-to-open.html)
