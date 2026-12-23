---
id: uhic
name: "UHIC"
also_known_as: []
kinds: ["raster"]
extensions: ["uhi"]
mime_types: []
platforms: ["DOS"]
developers: ["Uwe Herklotz"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "UHIC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# UHIC

A lossless packer for 24-bit pictures, for DOS. It turns a [BMP](../b/bmp.md), [TGA](../t/tga.md) or [Sun Raster](../s/sun-raster.md) file into a smaller one and back.

## How to recognise it

Begins with the text `UHI`, according to the ArchiveTeam wiki. The extension is `.uhi`. A test in 2012 used `.uhm`.

## Versions and variants

| Version | Fourth byte | Source |
|---|---|---|
| 1.0 beta | `10` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/UHIC) |
| 2.0 beta | `20` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/UHIC) |

## What opens it

| Program | What it does |
|---|---|
| UHIC (DOS) | the owner's own program; packs and unpacks |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

None found on the file.

- [UHIC](https://compression.ru/arctest/self/uhic.htm), compression.ru: the author's words about the program
- [Test of lossless packers](https://imagecompression.info/gralic/LPCB-Sept2012.html), September 2012

## Samples

None recorded yet.

## Original software

- [UHIC 2.0 beta](https://www.sac.sk/download/pack/uhic20.zip): DOS; writes this format
- [UHIC 1.0 beta](https://ftp.freexp.de/freexp/tools/Packer/UHIC10.RAR) (dead link, no archived copy found): DOS; writes this format

## Related formats

None recorded yet.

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

- The author called the program experimental, and a public beta.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/UHIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/UHIC), CC0
- <https://compression.ru/arctest/self/uhic.htm>
- <https://imagecompression.info/gralic/LPCB-Sept2012.html>
