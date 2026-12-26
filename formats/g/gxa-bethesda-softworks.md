---
id: gxa-bethesda-softworks
name: "GXA (Bethesda Softworks)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gxa", "rmp", "bmp"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "~1996"
date_basis: "sourced"
registry_ids:
  just_solve: "GXA (Bethesda Softworks)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xCarGraphics"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GXA (Bethesda Softworks)

GXA (also known as XCar graphics; correct name and origin unknown) is a graphics resource format that was used by a few video games. A file contains one or more raster images.

Games known to use GXA:
- T-Mek, by Atari Games, published by Time Warner Interactive and others. DOS version by Bits Corporation, a.k.a. Bits Studios.
- XCar: Experimental Racing, by Bethesda Softworks and Media Technology
- The Elder Scrolls Adventures: Redguard, by Bethesda Softworks

## How to recognise it

GXA files start with ASCII "`BMHD`", and end with "`END `".

They usually (always?) have bytes (hex) `00 00 00 22` at offset 4, and ASCII "`BPAL`" at offset 42.

Note: It's rare but possible for a Windows [BMP](../b/bmp.md) file to accidentally start with "`BMHD`", so it could be mistaken for GXA. It doesn't help that both formats can use file extension .bmp.

Names other tools give it: `XCar Graphics`.

## Versions and variants

Three kinds of packing: 0 is none, 1 is run lengths, and 2 is LZHUF.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: plain and with run lengths; refuses packing 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Redguard Preservation, [GXA bitmap archives](https://michidk.github.io/redguard-preservation/formats/GXA.html)

## Samples

- <https://discmaster.textfiles.com/browse/22879/PC%20Action%20Issue%2075%20(Febraio%201999).iso/redguard/redguarddemo.exe/data1.cab/Common_Files/system>
- [dexvert samples: xCarGraphics](https://sembiance.com/fileFormatSamples/image/xCarGraphics/)

## Original software

- [XCar: Experimental Racing](https://archive.org/details/XCAR_Bethesda_1997) (1997) for DOS. The disc was not opened for this page.
- The Elder Scrolls Adventures: Redguard and T-Mek, also DOS games

## Related formats

- [Redguard font (FNT)](../r/redguard-font.md)
- [Redguard model (3D, 3DC)](../r/redguard-3d-3dc.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format details

GXA has inconsistent endianness. Chunk lengths are big-endian; most other fields are little-endian.

### Layout

From the notes of Redguard Preservation. The order is `BMHD`, `BPAL`, `BBMP`, `END `. Each has its name (4) and the size of its content (4, **high byte first**), but `END ` has no size. The other numbers have the low byte first.

**BMHD**, 34 bytes: a title (22), not known (10), the number of pictures (2).

**BPAL**, 768 bytes: 256 colours of red, green and blue, from 0 to 63. Colour 0 is see-through.

**BBMP**: the pictures one after the other. Each has a head of 18 bytes, then its pixels, 1 byte each, row by row from the top.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not known |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | x offset |
| 8 | 2 | y offset |
| 10 | 2 | packing: 0, 1 or 2 |
| 12 | 6 | not known |

- **Packing 0**: width × height bytes.
- **Packing 1**: the packed size (4), then the data. A byte n of 128 or more means that the next byte is repeated n − 127 times. A smaller n means that n + 1 bytes follow as they are.
- **Packing 2**: the packed size (4), the unpacked size (4), then the data. It is the method of Okumura's `lzhuf.c`, the same as `lh1` in LHA archives: a window of 4,096 bytes that starts full of spaces, and Huffman codes that change while reading.

In some files the size of `BBMP` is the size of the whole file minus 4. A reader should stop at the end of the file.

## Open questions and notes

- Redguard has 65 of these files with 450 pictures: 320 are plain, 128 use packing 1 and 2 use packing 2.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GXA_(Bethesda_Softworks)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GXA_(Bethesda_Softworks)), CC0
- [wuimg: `src/lib/bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (XCar Graphics)
- [GXA bitmap archives](https://michidk.github.io/redguard-preservation/formats/GXA.html)
