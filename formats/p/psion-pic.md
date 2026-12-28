---
id: psion-pic
name: "Psion PIC"
also_known_as: ["PocketBook PIC"]
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Psion"]
developers: ["Psion"]
first_released: "~1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Psion PIC"
  pronom: ["fmt/1744"]
  wikidata: []
  loc: []
  dexvert: ["psionPIC"]
opened_by: "open tool"
status: researched
needs: []
---

# Psion PIC

Psion PIC (also known as Psion Series 3 bitmap or EPOC PIC) is a raster image file format associated with Psion's EPOC operating system, and used mainly on Psion PDA devices.

A Psion PIC file contains one or more bi-level bitmaps. Sometimes, two bitmaps should be combined to make a grayscale image. It's not clear whether it's possible to reliably determine which bitmaps should be combined.

## How to recognise it

Files begin with bytes `'P' 'I' 'C' 0xDC '0' '0'`.

Names other tools give it: `Psion Serie 3 bitmap`, `deark: psionpic`, `Psion Series 3 Bitmap file :psion3:`.

## Versions and variants

Only one version is known. The version number in the file is always `0`.

- **PocketBook PIC.** [ChangeFSI](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/ChangeFSI) for RISC OS reads files of Acorn's Pocket Book with the same layout. It takes a file with one bitmap as black and white from the first Pocket Book. A file with two bitmaps is from the Pocket Book II: both together give four shades. No bit set is white, only the bit of the first bitmap is light grey, only that of the second is dark grey, and both are black.

## What opens it

| Program | What it does |
|---|---|
| deark | reads |
| abydosconvert | decodes the picture |
| RECOIL | reads the first picture only; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [PBM2PIC.TGZ](http://cd.textfiles.com/blackphiles/PHILES/PSION/PBM2PIC.TGZ)
- [Tom's Editor Desktop](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor_Desktop)

## Documentation

- <http://www.davros.org/psion/psionics/bitmap.fmt>

### More links

- [EPOC](https://en.wikipedia.org/wiki/EPOC_%28operating_system%29)

## Samples

- [This Psion CD](http://cd.textfiles.com/psion/) contains some Psion PIC files, for example at [.../GRAPHICS/PICTURES/](http://cd.textfiles.com/psion/disk1/GRAPHICS/PICTURES/) and[.../GRAPHICS/DRA_0001/5PIC/](http://cd.textfiles.com/psion/disk1/GRAPHICS/DRA_0001/5PIC/)
- [dexvert samples: psionPIC](https://sembiance.com/fileFormatSamples/image/psionPIC/)

## Original software

- [Psion SIBO C SDK](https://archive.org/details/psion-sibo-c-sdk), Psion's development kit for these computers, with its books. The kit has the tool `wspcx.exe`, which makes PIC files from [PCX](../p/pcx.md) pictures, says its book for the Series 3. By the file list it also has small `.pic` files.
- [PC emulation of Psion Series 3](https://archive.org/details/s3-emul) (DOS, 1992)

## Related formats

- [EPOC MBM](../e/epoc-mbm.md) (successor format)
- [Psion IMG/APP](https://fileformats.archiveteam.org/wiki/Psion_IMG/APP) (may contain embedded PIC files)
- [Psion OPO/OPA](https://fileformats.archiveteam.org/wiki/Psion_OPO/OPA) (may contain embedded PIC files)

## Technical specification

Low byte first. An 8-byte header ends with the number of pictures. Each picture then has a 12-byte entry: a checksum, width, height, length, and the distance from the end of the entry to its data. Pixels are one bit each, not compressed, with the lowest bit on the left. Each row fills a whole number of 16-bit words.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Psion_PIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Psion_PIC), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 662
- [dexvert: `src/format/image/psionPIC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/psionPIC.js)
- [recoil: `recoil.fu` line 5265](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5265)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 373
- <http://www.davros.org/psion/psionics/bitmap.fmt>
