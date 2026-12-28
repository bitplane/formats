---
id: theatrix-wmo
name: "WMO film (Theatrix)"
also_known_as: []
kinds: ["animation"]
extensions: ["wmo", "mov"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Theatrix"]
first_released: "<=1995"
date_basis: "sourced limit: the date of the oldest film on a disc of the maker"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# WMO film (Theatrix)

Films of the program Big Science Comics. A frame is a rectangle packed in runs, laid over the last picture.

## How to recognise it

The file starts with `HEAD`, and `Ver1` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts pictures (in grey) and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/wmo.rs`: a reader

## Samples

- [Theatrix Sampler](https://archive.org/details/theatrix-sampler): [`Snootz/Tar_Crd2.wmo`](https://archive.org/download/theatrix-sampler/Theatrix%20Sampler%20%281996%29%28Theatrix%29%5BMac-PC%5D.iso/Snootz%2FTar_Crd2.wmo) (62,468 bytes), [`JMA/Mov5998.wmo`](https://archive.org/download/theatrix-sampler/Theatrix%20Sampler%20%281996%29%28Theatrix%29%5BMac-PC%5D.iso/JMA%2FMov5998.wmo) (72,693) and [`Bumptz/Bum_Logo.wmo`](https://archive.org/download/theatrix-sampler/Theatrix%20Sampler%20%281996%29%28Theatrix%29%5BMac-PC%5D.iso/Bumptz%2FBum_Logo.wmo) (792,819)

## Original software

- [Theatrix Sampler](https://archive.org/details/theatrix-sampler), 1996, Windows 95 and Macintosh: demo versions of four programs of the maker
- [Big Science Comics](https://archive.org/details/big-science-comics), 1996, Windows 3.1, Windows 95 and Macintosh, disc image

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `HEAD` |
| 4 | 4 | size of the head from here on: 30 + 8 for each frame |
| 8 | 4 | `Ver1` |
| 12 | 4 | 0 |
| 16 | 14 | unknown |
| 30 | 2 | probably the bits of a sample |
| 32 | 2 | samples in a second |
| 34 | 4 | unknown |
| 38 | | for each frame: how long it lasts in 60ths of a second (1 byte) and 7 unknown bytes |

Then blocks follow, each with a name (4 bytes), the size of its data (4 bytes) and the data:

| Name | Data |
|---|---|
| `BMAP` | picture. With a size of 12 nothing changes |
| `WAVE` | sound: 16 bits with a sign, **low** byte first, one channel |
| `KEYF` | known by name only |

**BMAP.** Top, left, bottom and right edge of a rectangle (2 bytes each; bottom and right are the first row and column after it), 4 bytes with flags, and packed pixels. The field has 640 × 480 pixels with one byte each. If the second byte of the flags isn't 0, another `BMAP` for the same frame follows.

A byte n is read. Below 0x80, n + 1 plain pixels follow. From 0x80 on, the next byte is written 257 − n times. The pixels fill the rectangle row by row from the top, and a run can go on in the next row.

A palette hasn't been found in the file.

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- On the Theatrix Sampler some films lie twice, with the endings `.wmo` and `.mov` and the same size.

## Sources

- Date: [Theatrix Sampler](https://archive.org/details/theatrix-sampler): `Hollywd/HOB_LOGO.mov` is dated 21 September 1995
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
