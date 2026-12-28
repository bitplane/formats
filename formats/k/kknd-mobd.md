---
id: kknd-mobd
name: "MOBD sprite (KKnD)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["mobd"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Beam Software"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# MOBD sprite (KKnD)

The sprites of the strategy games KKnD (Krush, Kill 'n' Destroy) and KKND2: Krossfire. A file is a net of lists that point to animations, frames, picture headers and pixels. The two games pack the pixels in different ways.

## How to recognise it

There is no signature at the start. The header of a picture begins with `SPRT` in the first game, and with `SPNS` or `SPRC` in the second, with the letters in reverse order.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenKrush](https://github.com/IceReaper/OpenKrush) | a new engine for both games, loads the sprites |
| [Kknd2Extractor](https://github.com/bri1234/Kknd2Extractor) | Python scripts that show and export the sprites of the second game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Kknd2Extractor, [`KkndFileMobd.py`](https://github.com/bri1234/Kknd2Extractor/blob/8f49e0bafe9d472aa93c736b7ccd86fbb234451e/Kknd2Reader/KkndFileMobd.py), for the second game
- [KKND decompilation notes](https://github.com/Wyrelade/KKND-Decomp/blob/4dfd5b100755421bac28ab9dab452b1db7a9c81f/KKND_NOTES.md), a few lines on the first game
- OpenKrush, [`Mobd.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Mobd.cs), [`MobdAnimation.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdAnimation.cs), [`MobdFrame.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdFrame.cs), [`MobdRenderFlags.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdRenderFlags.cs) and [`MobdImage.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdImage.cs)

## Samples

- Inside the packed files of the demo below, for example `LEVELS/640/SPRITES.LVL` (4,861,357 bytes) and `SUPSPR.LVL` in `kknd-demo.ZIP`

## Original software

- [KKnD, demo](https://archive.org/details/kknd-demo), Windows, 1997, in more than one version
- [KKnD Xtreme, demo](https://archive.org/details/KKNDXT)
- [KKnD](https://archive.org/details/KKND_-_Krush_Kill_n_Destroy_1997_Electronic_Arts), 1997, image of the disc
- [KKnD](https://archive.org/details/msdos_KKND_-_Krush_Kill_N_Destroy_1997), DOS, 1997, runs in the browser
- [KKnD 2: Krossfire](https://archive.org/details/kknd-2-krossfire), Windows, the files of the game
- [KKnD 2](https://archive.org/details/krush-kill-n-destroy-ii)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first. **All places are counted from the start of the container** that the file is kept in, not from the start of the MOBD file. To use a file on its own, a reader must know where it was and take that off.

**Animation**: a number that may be the speed, then the places of the frames, up to a 0 or −1. (Kknd2Extractor takes −1 to mean that it runs once, and 0 that it repeats, but isn't sure.) The file begins with animations, and after them comes a list with the places of those that show an object from all sides.

**Frame**: shift in x and y, a number not known, place of the picture header, place of a list of boxes, a number not known, place of a list of points or 0. A point has its number, x and y (in 1/256 pixel) and a number not known, and the list ends with −1.

**Picture header**: kind (4 letters in reverse), flags, in the second game the place of the palette, place of the picture.

**Palette**: 12 bytes not known, number of colours (2 bytes), and 2 bytes for each colour: 5 bits each of red, green and blue, with red in the highest place and the top bit unused. There can be a row of 256 colours for each player.

**Picture**: width, height, then the data. The pixels are numbers of colours, and what is skipped is clear.

The first game has no palette in the file.

*First game.* One byte comes first, and 2 means packed. A packed row begins with its size in bytes, this byte included. Then come lengths by turns: so many pixels to skip, so many pixels that follow. The rest of the row is clear. If bit 0 of the flags is set, the picture is mirrored.

*Second game.* The flags say how: bit 31 mirrored, bit 27 packed, bit 26 set for 256 colours and not set for 16. A packed row begins with its size (2 bytes for 256 colours, 1 byte for 16), without this number. 0 is an empty row. In the row, a byte below 0x80 skips so many pixels. From 0x80 on, (value − 128) pixels follow. With 16 colours two pixels share a byte, the upper 4 bits first, and each piece begins with a new byte. If the size of a row with 16 colours is above 0x80, the row isn't split into pieces: (value − 128) bytes with two pixels each follow.

## Open questions and notes

- For the second game the two readers agree. For the first, the packing of the rows rests on OpenKrush alone; the decompilation notes only confirm the headers and bit 0 of the flags.

## Sources

- Maker: [the demo at archive.org](https://archive.org/details/kknd-demo)
- Date: <https://en.wikipedia.org/wiki/KKnD_(video_game)>
- [`KkndFileMobd.py`](https://github.com/bri1234/Kknd2Extractor/blob/8f49e0bafe9d472aa93c736b7ccd86fbb234451e/Kknd2Reader/KkndFileMobd.py)
- [KKND decompilation notes](https://github.com/Wyrelade/KKND-Decomp/blob/4dfd5b100755421bac28ab9dab452b1db7a9c81f/KKND_NOTES.md)
- [`Mobd.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/Mobd.cs)
- [`MobdAnimation.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdAnimation.cs)
- [`MobdFrame.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdFrame.cs)
- [`MobdRenderFlags.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdRenderFlags.cs)
- [`MobdImage.cs`](https://github.com/IceReaper/OpenKrush/blob/297af4c4bc113bcd89b3f62babbe1fd427e041e6/OpenRA.Mods.OpenKrush/Assets/FileFormats/MobdImage.cs)
