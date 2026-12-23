---
id: uhic
name: "UHIC"
also_known_as: []
kinds: ["raster"]
extensions: ["uhi"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "UHIC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# UHIC

UHIC is a special-purpose file compression utility for DOS. It compresses only certain types of [BMP](../b/bmp.md), [TGA](../t/tga.md), and [Sun Raster](../s/sun-raster.md) graphics files. It was developed by Uwe Herklotz.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- UHIC 1.0 (beta): <https://ftp.freexp.de/freexp/tools/Packer/UHIC10.RAR>, <http://ambrosia60.ddnss.org/53f8ee03/drv_q/xp/freexp/tools/packer/UHIC10.ZIP>
- [UHIC 2.0 (beta)](https://www.sac.sk/download/pack/uhic20.zip)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- UHIC 1.0 and 2.0 beta; DOS; full program
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

- [UHARC](https://fileformats.archiveteam.org/wiki/UHARC) and [UHARC](https://fileformats.archiveteam.org/wiki/UHARC) - Other software by the same author

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

(Based on educated guesswork.)

The first three bytes are the ASCII signature "`UHI`".

The fourth byte is a version number: 0x10 for v1.0, or 0x20 for v2.0.

The fifth byte is a code for the original file format, and compression level:

 0 = Windows BMPv3
 1 = Windows BMPv3, max compression
 2 = Windows BMPv2
 3 = Windows BMPv2, max compression
 4 = Sun Raster
 5 = Sun Raster, max compression
 6 = TGA
 7 = TGA, max compression

## Open questions and notes

- lossless, 24-bit
- the author's page calls it a public beta
- Other work: PNGCrushCS open issue #585 (UHIC)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/UHIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/UHIC), CC0
- data/p3/obtain/hits.json
- <https://compression.ru/arctest/self/uhic.htm>
