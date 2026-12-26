---
id: stos-packed-screen
name: "STOS packed screen"
also_known_as: []
kinds: ["raster"]
extensions: ["pac", "mbk"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "1988"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "STOS packed screen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# STOS packed screen

STOS packed screen is an Atari raster graphics format. It is one of the "bank" formats used in [STOS memory bank](../s/stos-memory-bank.md) (MBK). This article explains some of the formats related to packed screen, some of which are also covered in other articles.

## How to recognise it

An MBK file containing a packed screen starts with "`Lionpoubnk`", has a nonzero number (4-byte big endian) at offset 10, has byte (hex) `81` at offset 14, and bytes `06 07 19 63` at offset 18. The signature at offset 18 is not sufficient by itself, because it also matches STOS character set files.

A raw packed screen file starts with bytes `06 07 19 63`. Following that is `00 00`, or `00 01`, or `00 02`.

## Versions and variants

The table under "Formats" below lists the kinds. They differ in the number of bit planes and colours.

## What opens it

| Program | What it does |
|---|---|
| deark | reads both `.mbk` files and plain packed screens |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [STOS Memory Bank file format](https://www.atari-wiki.com/index.php?title=STOS_Memory_Bank_file_format): the file that holds several banks

## Samples

- [Belgian Amiga Club - ADF Collection](https://archive.org/details/belgian-amiga-club-adf-collection) → BS1 part 01.zip → Astate - La Malediction des Templiers[...].adf → dat/*.PAC (standard low res)
- [No Fragments Archive 10: Diskmags](https://archive.org/details/cdrom-nf-archive-10) → MAGS/HIT_DISK/HD_89_2.MSA → DATA/*.MBK  (standard low res and high res in MBK)
- [No Fragments Archive 10: Diskmags](https://archive.org/details/cdrom-nf-archive-10) → MAGS/STOSSER/STOSSE23.MSA → STOSSER/*.MBK (standard low res and medium res in MBK)
- [No Fragments Archive 10: Diskmags](https://archive.org/details/cdrom-nf-archive-10) → MAGS/LEDGERS/LEDG_08.MSA → ARTICLES/*.MBK (PP1 in MBK)
- [TCE Falcon 030 Power CD #2](https://archive.org/details/atarist-tce-f030-powercd-2) → ST_STE/MAGS/STPLUS13.ARJ → stplus13.msa → ST+/*.DAJ (DAJ 4-plane and others)
See also [Picture Packer](../p/picture-packer.md).

## Original software

None recorded yet.

## Related formats

- [STOS memory bank](../s/stos-memory-bank.md): the container
- [AMOS Picture Bank](../a/amos-picture-bank.md): nearly the same layout, on the Amiga
- [Picture Packer](../p/picture-packer.md): uses the same packing

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

A packed screen can appear in an [MBK](../s/stos-memory-bank.md) container file, and maybe in other STOS formats. Or it can appear in a file by itself that starts with bytes `06 07 19 63`. Note that some [AMOS picture](../a/amos-picture-bank.md) files also start this way, and distinguishing the formats is not simple.

Independent of the container format, there are at least six different image formats. Unfortunately, there is not always a good way to tell which format a given image uses. The filename extension can help, but isn't always good enough.

### Format details

Internally, packed screen format is very similar to [AMOS Picture Bank](../a/amos-picture-bank.md), just with different rules for how many planes there can be, etc. The compression is a kind of [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding), applied twice.

The header in deark's source, big-endian, 2 bytes each if nothing else is said:

| Offset | Meaning |
|---|---|
| 0 | `06 07 19 63` |
| 4 | resolution code |
| 10 | width in units of 16 pixels |
| 12 | height in slices |
| 16 | rows in a slice |
| 20 | place of the bit list R, 4 bytes |
| 24 | place of the bit list P, 4 bytes |
| 38 | 16 colours of the Atari ST |
| 70 | picture bytes |

All places count from byte 0 of this header. To unpack, take the first byte of the picture and the first of R. For each byte of the output, take a bit of R, highest first. If it is 1, take the next picture byte. Then write the current picture byte. Before each 8 bits of R, take a bit of P. If it is 1, take the next byte of R; if not, use the last 8 bits of R again. So the very first byte of the picture or of R is skipped if the first bit is a 1.

The output has one plane after the other, the lowest bit first. In a plane come the slices from top to bottom. In a slice the bytes run down a column of 8 pixels, and the columns go from left to right.

### Formats

| Format | Res. code | Planes | Colors | Remarks |
|---|---|---|---|---|
| Standard low res. | 0 | 4 | 16 |  |
| Standard medium res. | 1 | 2 | 4 | Same as [Picture Packer](../p/picture-packer.md) PP2. |
| Standard high res. | 2 | 1 | 2 |  |
| Picture Packer PP1 | 1 | 2 | 16 | Refer to [Picture Packer](../p/picture-packer.md). |
| Picture Packer PP3 | 1 | 2 | 2 | Refer to [Picture Packer](../p/picture-packer.md). |
| "DAJ" 4-plane | 0 | 4 | 4 | Used by a viewer for the ST+ (ST Plus) Atari diskmagazine. |

The "resolution code", which implies the number of planes, is stored in the file. The number of colors is not.

## Open questions and notes

None recorded yet.

## Sources

- [deark: `modules/mbk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mbk.c) and [`src/fmtutil-rle.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/src/fmtutil-rle.c)

- Date: <https://en.wikipedia.org/wiki/STOS_BASIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STOS_packed_screen), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
