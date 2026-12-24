---
id: nes-screen-tool
name: "NES Screen Tool files"
also_known_as: ["NESST", "NES nametable file"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["nam", "map", "atr", "pal", "rle", "nss"]
mime_types: []
platforms: ["Windows"]
developers: ["Shiru"]
first_released: "2010"
date_basis: "the program's readme: version 1.0 is dated 4 December 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# NES Screen Tool files

NES Screen Tool is a public domain Windows program for making screens for the Nintendo Entertainment System. It saves the parts of a screen in the form in which the console's picture chip uses them: the table of tile numbers, the colour areas and the palette. The tiles themselves are in a `.chr` file, see [NES CHR](../n/nes-chr.md).

## How to recognise it

Only the session file `.nss` has a signature. It starts with eight letters: `NSTssTXT` in the text form used now, and `NESSTses` or `NSTses00` in two older binary forms. A `.nam` file has 960 or 1,024 bytes, an `.atr` file 64 and a `.pal` file 16.

## Versions and variants

| Ending | What it holds |
|---|---|
| `.nam` | one screen of 32×30 tiles, with or without the colour areas |
| `.map` | a picture of 4×4 to 4096×4096 tiles, with colour areas |
| `.atr` | only the colour areas of one screen |
| `.pal` | four palettes of four colours |
| `.rle` | a packed `.nam` |
| `.nss` | a session: everything that is open in the program |

- The program also writes the data as C headers (`.h`) and as assembler text.
- For simple animations the program goes through files whose names end in a number of three digits, such as `xxx_000.nam`.

## What opens it

| Program | What it does |
|---|---|
| [NES Screen Tool](https://shiru.untergrund.net/software.shtml) | the original program, free |
| [nestool](https://github.com/jpwhiting/nestool) | reads and shows `.nam` files with their tiles and palettes |
| [nesqt](https://github.com/lovercast/nesqt) | reads `.nam` files with their colour areas |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [readme of NES Screen Tool](https://github.com/BrokeStudio/NES-Screen-Tool/blob/00fa834e8aaaa70c4513ad57b6ca58f7253b7120/readme.txt), in a copy of the program's public domain source
- [`UnitMain.cpp`](https://github.com/BrokeStudio/NES-Screen-Tool/blob/00fa834e8aaaa70c4513ad57b6ca58f7253b7120/src/UnitMain.cpp): all readers and writers of the program
- [nestool: `nametable.cpp`](https://github.com/jpwhiting/nestool/blob/bcebda54a3ab24fc5d60294815305e418f99beee/src/nametable.cpp), an independent reader of `.nam`
- [nesqt: `nametable.cpp`](https://github.com/lovercast/nesqt/blob/030a1f7a60d1071ffbc258d810556ff8cfebcb1c/nametable.cpp) and [`attr.cpp`](https://github.com/lovercast/nesqt/blob/030a1f7a60d1071ffbc258d810556ff8cfebcb1c/attr.cpp), another one

## Samples

None recorded yet.

## Original software

NES Screen Tool by Shiru, versions 1.0 (2010) to 2.51 (2020).

## Related formats

- [NES CHR](../n/nes-chr.md): the tiles

## Technical specification

**`.nam`.** 960 bytes, one tile number for each of the 32×30 places, row by row from the top left. Then there may be 64 bytes of colour areas.

**Colour areas (`.atr`, and the end of `.nam`).** 8×8 bytes, row by row, each for a square of 4×4 tiles. Each pair of bits is the number of the palette (0 to 3) for 2×2 tiles: bits 0 and 1 top left, 2 and 3 top right, 4 and 5 bottom left, 6 and 7 bottom right.

**`.map`.** The tile numbers row by row, then the colour areas, one byte for each 4×4 tiles, with width and height divided by four and rounded up. The size stands at the end of the file: width and height in tiles, 2 bytes each, low byte first.

**`.pal`.** 16 bytes, each the number of a colour in the console's fixed set.

**`.rle`.** The first byte of the file is a value that does not occur in the data. It works as a mark. All other bytes stand for themselves. After a mark comes a count: the byte before it is repeated that many more times. A mark with the count 0 ends the file.

**`.nss`, text form.** After the signature come lines in the form `Name=value`, such as `Palette=`, `NameTable=`, `AttrTable=`, `CHRMain=` and `MetaSprites=`. `VarNameW` and `VarNameH` give the size of the picture in tiles. Data is written as hexadecimal numbers of two digits. A number in square brackets, also hexadecimal, means that the byte before it occurs that many times in all.

## Open questions and notes

- An older version of the program could write a file one byte too short (959 or 1,023 bytes). The program still reads those.
- The readme warns that sessions may not load in another version of the program.
- The binary sessions are not described here.

## Sources

- [readme of NES Screen Tool](https://github.com/BrokeStudio/NES-Screen-Tool/blob/00fa834e8aaaa70c4513ad57b6ca58f7253b7120/readme.txt)
- [`UnitMain.cpp`](https://github.com/BrokeStudio/NES-Screen-Tool/blob/00fa834e8aaaa70c4513ad57b6ca58f7253b7120/src/UnitMain.cpp)
- [nestool: `nametable.cpp`](https://github.com/jpwhiting/nestool/blob/bcebda54a3ab24fc5d60294815305e418f99beee/src/nametable.cpp)
- [nesqt: `nametable.cpp`](https://github.com/lovercast/nesqt/blob/030a1f7a60d1071ffbc258d810556ff8cfebcb1c/nametable.cpp)
- [`attr.cpp`](https://github.com/lovercast/nesqt/blob/030a1f7a60d1071ffbc258d810556ff8cfebcb1c/attr.cpp)
