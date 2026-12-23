---
id: mamiya-mef
name: "Mamiya MEF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["mef"]
mime_types: []
platforms: []
developers: ["Mamiya"]
first_released: "~2004"
date_basis: "sourced; the year the camera was announced"
registry_ids:
  just_solve: "Mamiya MEF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["versions", "specification"]
---

# Mamiya MEF

Raw pictures from Mamiya's digital cameras. Mamiya announced the ZD, a medium format camera with 22 million pixels, in 2004, and later a separate ZD back for its film cameras. "Mamiya RAW" can also mean [Leaf MOS](../l/leaf-mos.md) files.

## How to recognise it

The extension is `.mef`. At least some files are built like [DNG](../d/dng.md), so they should begin like a [TIFF](../t/tiff.md).

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the picture; its camera list has the Mamiya ZD |
| ImageMagick | reads, with the help of a raw library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Mamiya.

- [Mamiya on Wikipedia](https://en.wikipedia.org/wiki/Mamiya)

## Samples

- <http://www.rawzor.com/downloads/samples2_original.zip> (dead link, no archived copy found) → MMFC0184.MEF
- [RAW-Samples: Mamiya](http://www.rawsamples.ch/index.php/en/mamiya)

## Original software

None recorded yet.

## Related formats

- [DNG](../d/dng.md) and [TIFF](../t/tiff.md): the layout is like these
- [Leaf MOS](../l/leaf-mos.md)

## Technical specification

From the ArchiveTeam wiki, for at least some files. The first directory holds a small preview and points to three more. The first of those has the full picture and the other two have smaller versions. There is also an Exif part, with Mamiya's own notes stored without a signature.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mamiya_MEF), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- Date: <https://en.wikipedia.org/wiki/Mamiya>
- <https://www.libraw.org/supported-cameras>
