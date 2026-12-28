---
id: grand-prix-2-jam
name: "Grand Prix 2 picture (JAM)"
also_known_as: ["JAM"]
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["jam"]
mime_types: []
platforms: ["DOS"]
developers: ["MicroProse"]
first_released: "1996"
date_basis: "sourced: the game and its files are of 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Grand Prix 2 picture (JAM)

The pictures of the racing game Grand Prix 2: the paint of the cars, the helmets, the adverts along the track. The game has about 200 of them in the folder `GAMEJAMS`. One file can hold many small pictures on a common sheet.

## How to recognise it

There is no mark. The whole file is scrambled; see below. A file that belongs to the game begins, once cleared, with a count from 1 to 256.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GP2JAM](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/GP2JAM.TXT) by Trevor Kellaway (DOS) | turns JAM into BMP and back; the source is open |
| [GP2 Track Editor](https://github.com/paulhoad/gp2trackeditor/blob/8788b13fc114ae1bc11a66f8c5126df848d29bc9/Jam.cpp) | has a JAM reader and editor |

## Documentation

- [GP2JAM: manual](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/GP2JAM.TXT), version 2.0, 28 September 1996
- GP2JAM: [`JAM.CPP`](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/JAM.CPP) and [`JAM.H`](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/JAM.H), the reader and the fields
- GP2 Track Editor: [`Jam.cpp`](https://github.com/paulhoad/gp2trackeditor/blob/8788b13fc114ae1bc11a66f8c5126df848d29bc9/Jam.cpp) and [`Jam.h`](https://github.com/paulhoad/gp2trackeditor/blob/8788b13fc114ae1bc11a66f8c5126df848d29bc9/Jam.h), the sheet and the palettes

## Samples

- [`PAVSANMA.JAM`](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/PAVSANMA.JAM) and the same as [BMP](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/pavsanma.bmp)

## Original software

- [Grand Prix 2, American version 1.0B](https://archive.org/details/microprose-grand-prix-2-game) (1996), and [the British one](https://archive.org/details/grand-prix-2)
- [Manual of the game](https://archive.org/details/microprose-grand-prix-2-manual)
- [Grand Prix 2 tools](https://archive.org/details/grand-prix-2-complete-tools-archive), a collection of programs by players

## Related formats

- Other formats with the ending `.jam`: [JAM (compressed image)](../j/jam-compressed-image.md), [JAM video](../j/jam-video.md), [JAM (Disney's Aladdin)](../j/jam-disney-s-aladdin.md)

## Technical specification

All numbers have the low byte first.

**Scrambling.** The file is read as 32-bit words. Each is combined by XOR with a key. The first key is `B082F165`; each next one is the last times 5, cut to 32 bits. If one to three bytes are left over, only the first of them is changed, with the low byte of the key. The same step scrambles and clears.

**Header**, 4 bytes: the number of pictures and the size of the pixels divided by 256, both 16-bit.

**Entries**, 32 bytes for each picture:

| Position | Content |
|---|---|
| 0, 1 | x and y of the picture on the sheet, one byte each |
| 4, 6 | width and height |
| 12 | a pointer; neither program uses it |
| 16 | size of its palettes divided by 4; 0 when there are none |
| 18 | number of the picture |

The other fields have no known meaning. After the entries come the palettes of all pictures, and then the pixels of the sheet, one byte each, 256 to a row. GP2JAM takes files of up to 256 KB.

Each picture has four palettes of equal size. They do not hold colours: a pixel is a place in the palette, and the number there is a colour of the game's own fixed set of 256. GP2 Track Editor uses the first of the four. Without palettes the pixels are the numbers of the colours themselves.

## Open questions and notes

- What the other three palettes are for is not told in the sources.

## Sources

- Date: [archive.org, the American version](https://archive.org/details/microprose-grand-prix-2-game), 1996
- [GP2JAM: manual](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/GP2JAM.TXT)
- GP2JAM: [`JAM.CPP`](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/JAM.CPP) and [`JAM.H`](https://github.com/tkellaway/gp2-utils/blob/bd98f8a394c8ad9c5f1e32661574c90ca2d86931/GP2JAM/JAM.H)
- GP2 Track Editor: [`Jam.cpp`](https://github.com/paulhoad/gp2trackeditor/blob/8788b13fc114ae1bc11a66f8c5126df848d29bc9/Jam.cpp) and [`Jam.h`](https://github.com/paulhoad/gp2trackeditor/blob/8788b13fc114ae1bc11a66f8c5126df848d29bc9/Jam.h)
