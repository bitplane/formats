---
id: propeller-mgr
name: "Propeller MGR picture"
also_known_as: []
kinds: ["raster", "animation"]
extensions: ["mgr"]
mime_types: []
platforms: ["Windows"]
developers: ["propeller"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Propeller MGR picture

One or more packed [BMP](../b/bmp.md) files in one file, from the Japanese visual novel maker propeller.

## How to recognise it

There is no signature. The file starts with a small number, the count of pictures. If it is more than 1, the first four bytes after it are the end of the list: 2 plus four times the count.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows single pictures, and reads files with several as an archive |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | unpacks all pictures as BMP |
| [exmpk](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exmpk.html) by asmodean | unpacks archives and turns the pictures into BMP; came with its source, July 2007 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Propeller/ImageMGR.cs) and [`ArcMGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Propeller/ArcMGR.cs)
- [arc_unpacker, `mgr_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/propeller/mgr_archive_decoder.cc)
- [asmodean, `exmpk`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exmpk.html): an archived page with the tool and a list of the products it was tried with

## Samples

None recorded yet.

## Original software

- [Bullet Butlers](https://archive.org/details/bullet-butlers-juudan-no-kanata) (Boost On, 2012, PlayStation Portable)
- [Ayakashibito](https://archive.org/details/ayakashibito-genyou-ibunroku-portable) (HuneX, 2009, PlayStation Portable)

These are versions of propeller's games by other makers. Whether they have files of this kind isn't known.

## Related formats

- [MGR bitmap](../m/mgr-bitmap.md): a different format with the same ending
- [BMP](../b/bmp.md): what is inside

## Technical specification

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 2 | number of pictures |
| 4 each | start of each picture, counted from the start of the file; this list is there only if the number is more than 1 |

Each picture:

| Size | Meaning |
|---|---|
| 4 | length after unpacking |
| 4 | packed length |
| | packed BMP file |

**Packing.** A control byte is read:

- **Below 0x20:** the control byte plus 1 is a count of bytes that follow as they are.
- **0x20 and more:** a copy. The top three bits are the length. If they are 7, another byte is read and added. Then 2 is added, so the shortest copy has 3 bytes. The lower five bits are the high part of the distance, and the next byte is the low part. 1 is added to the distance, so 0 means the byte just before.

There is no window with a start value; copies come from the finished output and can overlap it.

## Open questions and notes

- GARbro uses the fourth byte of 32-bit pictures as alpha.

## Sources

- [GARbro, `ImageMGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Propeller/ImageMGR.cs)
- [`ArcMGR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Propeller/ArcMGR.cs)
- [arc_unpacker, `mgr_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/propeller/mgr_archive_decoder.cc)
- [asmodean, `exmpk`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exmpk.html)
