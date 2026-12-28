---
id: trickster-online-nori
name: "Trickster Online sprite (NORI)"
also_known_as: ["NRI", "BAC", "GAWI"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["nri", "bac"]
mime_types: []
platforms: ["Windows"]
developers: ["Ntreev Soft"]
first_released: "<=2006"
date_basis: "sourced limit: the date of a forum topic about the files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Trickster Online sprite (NORI)

Pictures and animations of the online game Trickster Online: characters, objects on the map and backgrounds. One file holds many pictures and says how each animation puts them together.

## How to recognise it

The file starts with `NORI`, and `GAWI` stands at offset 40. Some files are compressed as a whole; there the usual zlib bytes, such as `78 9C`, stand at offset 12.

## Versions and variants

- **Versions 300 to 303**: they differ in the unknown data after each frame
- **8, 16, 24 and 32 bits per pixel**: the older description knows only the first three
- **Plain or packed row by row**
- **Compressed as a whole** with zlib

## What opens it

| Program | What it does |
|---|---|
| [TNT, The NORI Tool](https://github.com/TricksterOnline/TNT) (Java) | takes the pictures out and builds new files |
| [TricksterMap](https://github.com/seng96/TricksterMap) (C#, written with the help of AI) | shows the pictures and animations on their maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NORI_format.md](https://github.com/TricksterOnline/TNT/blob/b4ab8b3592b8c26514b923eacc6aa44f17371ac8/docs/NORI_format.md), the description by the Libre Trickster team
- [Extract.java](https://github.com/TricksterOnline/TNT/blob/b4ab8b3592b8c26514b923eacc6aa44f17371ac8/src/Extract.java) and [NORI.java](https://github.com/TricksterOnline/TNT/blob/b4ab8b3592b8c26514b923eacc6aa44f17371ac8/src/NORI.java), their reader
- [NoriScenePixels.cs](https://github.com/seng96/TricksterMap/blob/ed07e0287095adef53b8f6b149555bb138188b36/TricksterMap/Scene/NoriScenePixels.cs), [NoriSceneResource.cs](https://github.com/seng96/TricksterMap/blob/ed07e0287095adef53b8f6b149555bb138188b36/TricksterMap/Scene/NoriSceneResource.cs) and [NoriAnimationIndex.cs](https://github.com/seng96/TricksterMap/blob/ed07e0287095adef53b8f6b149555bb138188b36/TricksterMap.Core/Scene/NoriAnimationIndex.cs), a second reader, written with the help of AI

## Samples

None recorded yet.

## Original software

- [Trickster Online Installer CD](https://archive.org/details/tocd-2007), Ntreev, 2007, Windows: the installer of the game (`FullPakTrickster.exe`, 485,809,561 bytes, dated 24 July 2007)

## Related formats

None known.

## Technical specification

From the team's description. The second reader agrees on the parts that both cover. All numbers are little-endian and have 32 bits unless noted.

**File compressed as a whole:** 4 bytes mark, the size after unpacking, the size before, then zlib data.

**Header, 40 bytes:**

| Offset | Meaning |
|---|---|
| 0 | `NORI` |
| 4 | version, 300 to 303 |
| 8 | five numbers of unknown meaning |
| 28 | number of animations |
| 32 | size of the file without the picture part |
| 36 | size of the file |

**Picture part, header of 44 bytes:**

| Offset in the file | Meaning |
|---|---|
| 40 | `GAWI` |
| 44 | version, 300 |
| 48 | bits per pixel |
| 52 | 1 when the rows are packed |
| 56 | 1 when there is a palette |
| 60 | four numbers of unknown meaning |
| 76 | number of picture entries |
| 80 | size of the picture part |

**Palette, when there is one:** `PAL_`, version (100), four unknown numbers, a flag, the size of this part, then 256 colours of 3 bytes. When the flag is set, two more numbers follow: the first and last colour of the main part of the palette, usually 111 and 254.

**Offsets:** one number per entry, counted from the end of this list. When the rows are packed, 28 more bytes must be added for each entry that comes before.

**An entry:** the number of pictures in it. A count of 0 means that nothing follows. Each picture has six numbers and its data: size of the data, width, height, one unknown number, and its place, x and y.

**Pixels:**

| Bits | Layout |
|---|---|
| 8 | number of a palette colour |
| 16 | 5 bits each for red, green and blue, with red highest. The top bit is not used |
| 24 | blue, green, red |

**Packed rows:** each row starts with a 16-bit size, which counts itself. Then pairs of 16-bit numbers follow until the size is reached: the number of clear pixels, the number of drawn pixels, and the drawn pixels themselves. In plain pictures the clear pixels have the colour FF00FF, or number 0 with a palette.

**Animations** follow the picture part. First comes one offset per animation. An animation has a name of 32 bytes in EUC-KR, the number of frames and one offset per frame. A frame has its time in milliseconds and the number of planes. A plane has seven numbers:

| Number | Meaning |
|---|---|
| 1 | which picture entry |
| 2, 3 | place, x and y |
| 4 | opacity in percent |
| 5 | 0 as it is, 1 mirrored left to right, 2 top to bottom, 3 both |
| 6 | way of mixing. The second reader takes 4 as adding |
| 7 | a flag of unknown meaning |

Each frame ends with a block of points, mostly unknown bytes and the name of a sound. Its size depends on the version; the team's description lists the parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: [XeNTaX forum, Tricksteronline Image Files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tricksteronline%20Image%20Files%20%5E%5E_2053.md), 21 August 2006
- [NORI_format.md](https://github.com/TricksterOnline/TNT/blob/b4ab8b3592b8c26514b923eacc6aa44f17371ac8/docs/NORI_format.md)
- [Extract.java](https://github.com/TricksterOnline/TNT/blob/b4ab8b3592b8c26514b923eacc6aa44f17371ac8/src/Extract.java)
- [NORI.java](https://github.com/TricksterOnline/TNT/blob/b4ab8b3592b8c26514b923eacc6aa44f17371ac8/src/NORI.java)
- [NoriScenePixels.cs](https://github.com/seng96/TricksterMap/blob/ed07e0287095adef53b8f6b149555bb138188b36/TricksterMap/Scene/NoriScenePixels.cs)
- [NoriSceneResource.cs](https://github.com/seng96/TricksterMap/blob/ed07e0287095adef53b8f6b149555bb138188b36/TricksterMap/Scene/NoriSceneResource.cs)
- [NoriAnimationIndex.cs](https://github.com/seng96/TricksterMap/blob/ed07e0287095adef53b8f6b149555bb138188b36/TricksterMap.Core/Scene/NoriAnimationIndex.cs)
