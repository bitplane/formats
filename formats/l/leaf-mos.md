---
id: leaf-mos
name: "Leaf MOS"
also_known_as: []
kinds: ["camera raw"]
extensions: ["mos"]
mime_types: []
platforms: []
developers: ["Leaf"]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Leaf MOS"
  pronom: ["fmt/1063"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "specification"]
---

# Leaf MOS

The raw picture file of digital camera backs by Leaf, which go on medium and large format cameras. It is also known as Aptus or Mamiya MOS.

## How to recognise it

A big-endian TIFF header (`4D 4D 00 2A`), compression number 99 in the first directory, and TIFF tag 34310.

## Versions and variants

No versions were found. PRONOM lists it as "Leaf Mosaic Raw Image", [fmt/1063](https://pronom.nationalarchives.gov.uk/fmt/1063).

## What opens it

| Program | What it does |
|---|---|
| [LibRaw](https://www.libraw.org/) and programs built on it (ImageMagick) | decodes the raw picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No maker's document was found.

## Samples

- [RAW-Samples: Aptus](http://www.rawsamples.ch/index.php/en/aptus)

## Original software

None recorded yet.

## Related formats

- [Mamiya MEF](../m/mamiya-mef.md): sometimes counted in the same family
- [TIFF](../t/tiff.md): the file structure
- [Lossless JPEG](../l/lossless-jpeg.md): the compression

## Technical specification

A TIFF file. The full picture is in the first directory, packed as lossless JPEG. Leaf's own settings are in tag 34310, in a block marked `PKTS`. LibRaw also reads white balance from tag 34306 and a colour table from tag 34307.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9
- Wikipedia says that Leaf brought out its first digital back in 1991. When this file started was not found.
- Infinity Engine games use `.mos` for something else, according to TrID.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Leaf_MOS), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [LibRaw: `tiff.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/tiff.cpp)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
- <https://en.wikipedia.org/wiki/Leaf_(Israeli_company)>
