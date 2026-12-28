---
id: pbmp-palette-image
name: "PBMP palette image"
also_known_as: ["Phoenix BMP", "Dynamix PBMP bitmap"]
kinds: ["raster", "texture", "game graphics, sprite or bitmap font"]
extensions: ["bmp", "pba", "pbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Dynamix"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the demo of Starsiege: Tribes"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pbmpPaletteImage"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# PBMP palette image

The bitmap of the later 3Space games by Dynamix, such as Starsiege and Starsiege: Tribes. Siege Studio calls it Phoenix BMP. The files end in `.bmp`, like Windows bitmaps, but have another structure. Most have 8 bits per pixel and no palette of their own: a number says which palette of a palette file belongs to them.

## How to recognise it

The file starts with the letters `PBMP`. A list of several pictures (`.pba`) starts with `PBMA`.

## Versions and variants

- **PBMP:** one picture, with or without smaller copies for greater distances.
- **PBMA:** a list of PBMP pictures.
- The same games also use ordinary Windows bitmaps ([BMP](../b/bmp.md)). In those, the first reserved field of the file header can hold 0xF5F7, and then the second one is the number of the palette.

Bitmaps of Dynamix's earlier games are other formats: [`BMP:`](../d/dynamix-bmp.md) and the [DBM of the Earthsiege games](../e/earthsiege-dbm.md).

- **King's Quest: Mask of Eternity** (the eighth King's Quest) uses PBMP too, in files that end in `.pbm` or, inside its archives, `.bmp`. They have 8 or 24 bits per pixel. The size after the letters `PBMP` doesn't describe the data in these files, so a reader has to go on with the first part right after it.

## What opens it

An open tool can read it.

| Program | What it does |
|---|---|
| [Siege Studio](https://github.com/open-siege/siege-studio) | shows and converts PBMP and PBMA, and writes PBMP |
| [TribesViewer](https://github.com/jamesu/TribesViewer) | reads it as textures of the models it shows |
| [KQ8R](https://github.com/Eric-lz/KQ8R) | reads the pictures of King's Quest: Mask of Eternity; written with AI tools, as its README says |

dexvert's source also has an AI-written decoder, `pbmp2png`, that is not in use and says it has no palette support.

## Documentation

- [Siege Studio, `BMP.md`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/bmp/BMP.md): the parts of the file and what they are for
- [Siege Studio, `bitmap.cpp`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/bmp/bitmap.cpp): code that reads and writes PBMP and reads PBMA
- [TribesViewer, `CommonData.cpp`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.cpp) and [`CommonData.h`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.h): code that reads PBMP, with the meaning of the flags and of the version number
- [KQ8R, `bitmap.rs`](https://github.com/Eric-lz/KQ8R/blob/0a4ab04b3b6a7f66df9f2a35cea419f1bbc2fe98/crates/kq8-data/src/bitmap.rs): AI-written code that reads PBMP as King's Quest: Mask of Eternity uses it

## Samples

None recorded yet.

## Original software

- [Starsiege: Tribes, demo](https://archive.org/details/tribesdemo) (Dynamix, 1998, Windows)
- [Starsiege: Tribes](https://archive.org/details/starsiege-tribes-retail-bit-4-bit.-7z) (Dynamix, December 1998, Windows)
- [Starsiege, promotional disc](https://archive.org/details/starsiege-atr-2.1-promotional-disc) (1998)
- [Starsiege, demo](https://archive.org/details/Starsiege) (Dynamix, 1999, Windows)

## Related formats

- [Dynamix palettes](../d/dynamix-palette.md): the palette files these pictures need
- [Dynamix BMP](../d/dynamix-bmp.md) and [Earthsiege DBM](../e/earthsiege-dbm.md): bitmaps of the same maker's older games

## Technical specification

Numbers have the low byte first.

The file starts with `PBMP` and the size of the rest (4 bytes). Parts follow, each with a name of four letters, a 4-byte size and its data. TribesViewer rounds the size up to an even number to find the next part, or up to a multiple of 4 if the top bit of the size is set.

| Part | Content |
|---|---|
| `head` | 20 bytes, see below |
| `RIFF` | optional: a palette in Microsoft's RIFF form (`PAL `), 4 bytes per colour: red, green, blue and one more |
| `data` | the pixels |
| `DETL` | 4 bytes: number of sizes in the file, the full picture included |
| `PiDX` | optional, 4 bytes: number of the palette to use |

**`head`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version; TribesViewer takes the lower 3 bytes as the number of parts that follow, and the top byte has to be 0 |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | bits per pixel |
| 16 | 4 | flags |

**Flags:** 1 transparent, 2 fuzzy, 4 translucent, 8 has its own memory, 16 additive, 32 subtractive, 64 opacity of 8 bits. Siege Studio writes version 3 and flags 8.

**Pixels:** nothing is packed. Each row is filled up to a multiple of 4 bytes. TribesViewer turns the rows of Windows bitmaps over and leaves those of PBMP as they are, so the top row is first. The smaller copies follow in the same part; TribesViewer takes each as a quarter of the bytes of the one before.

**PBMA:** `PBMA` and a 4-byte size, then one part with a name and a 4-byte size. In that part the number of pictures stands twice, 4 bytes each. The PBMP pictures follow one after the other.

**In King's Quest: Mask of Eternity** (after KQ8R): with 24 bits, a pixel is blue, green, red. Rows are filled up to a multiple of 4 bytes only in files with a single size; with smaller copies, rows stand without filling and each copy follows the one before. There are at most 9 sizes. A part `PPAL` with a palette can follow, which the game skips. KQ8R calls the flag 2 "dither", where Siege Studio says "fuzzy".

## Open questions and notes

- Siege Studio's authors aren't sure that both numbers in PBMA are the number of pictures. They have not seen a file where they differ.
- TribesViewer reads at most 9 sizes of a picture.
- dexvert lists `PBMP` as a format it can't open, without an origin. That it is this one is taken from the four letters and the ending.

## Sources

- Date: the item [Starsiege: Tribes, demo](https://archive.org/details/tribesdemo), 1998
- [dexvert: `UNSUPPORTED.md`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
- [Siege Studio, `BMP.md`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/bmp/BMP.md)
- [Siege Studio, `bitmap.cpp`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/bmp/bitmap.cpp)
- [TribesViewer, `CommonData.cpp`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.cpp)
- [TribesViewer, `CommonData.h`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.h)
- [KQ8R, `bitmap.rs`](https://github.com/Eric-lz/KQ8R/blob/0a4ab04b3b6a7f66df9f2a35cea419f1bbc2fe98/crates/kq8-data/src/bitmap.rs)
