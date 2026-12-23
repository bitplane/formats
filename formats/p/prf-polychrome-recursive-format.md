---
id: prf-polychrome-recursive-format
name: "PRF (Polychrome Recursive Format)"
also_known_as: []
kinds: ["raster"]
extensions: ["prf"]
mime_types: []
platforms: []
developers: ["Brian Raiter"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "PRF (Polychrome Recursive Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PRF (Polychrome Recursive Format)

PRF (Polychrome Recursive Format) is a raster image file format developed by Brian Raiter. It is very similar to [MRF](../m/mrf-monochrome-recursive-format.md), but extended to support grayscale and color images.

## How to recognise it

Files begin with a 4-byte ASCII signature: "`PRF1`".

## Versions and variants

Only one version is known; its number is in the signature.

## What opens it

| Program | What it does |
|---|---|
| zgv (C, open source) | decodes the picture: by the wiki |
| XnView | named in its format list, depth unknown |
| prf tools | the author's own programs; convert to and from PNM; public domain |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [prf.tar.gz](http://www.muppetlabs.com/~breadbox/pub/software/prf.tar.gz)
- [xzgv 0.8](ftp://ftp.ibiblio.org/pub/Linux/apps/graphics/viewers/X/xzgv-0.8.tar.gz) (but not necessarily newer versions)

## Documentation

- [PRF](http://www.muppetlabs.com/~breadbox/software/prf.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MRF](../m/mrf-monochrome-recursive-format.md): the black and white format it extends

## Technical specification

High byte first. After the signature come 32-bit width and height and the number of bits per pixel less one. The picture is cut into squares of 64x64 pixels. Each is split into four again and again until all its pixels are the same; high bits that all pixels share are written once.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PRF_(Polychrome_Recursive_Format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PRF_(Polychrome_Recursive_Format)), CC0
- <http://www.muppetlabs.com/~breadbox/software/prf.html>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 353
