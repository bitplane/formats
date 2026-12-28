---
id: game-boy-printer-capture
name: "Game Boy Printer capture"
also_known_as: ["Game Boy Printer packets"]
kinds: ["raster", "text or character art"]
extensions: ["txt"]
mime_types: []
platforms: ["Game Boy"]
developers: ["Nintendo", "mofosyne"]
first_released: ">=1998"
date_basis: "sourced limit: the year the printer came out"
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

# Game Boy Printer capture

What a Game Boy sends to Nintendo's Game Boy Printer, written down as text. People connect a small circuit board in place of the printer, and its program records the bytes. The picture has to be put together from the packets. The same packets are also what emulators of the printer read.

## How to recognise it

Text with bytes in hexadecimal digits. Each packet starts with `88 33` or `0x88, 0x33`.

## Versions and variants

The Arduino Gameboy Printer Emulator writes the bytes either as `88 33 01`, with the printer's answers between the packets, or as `0x88, 0x33, 0x01`, with the answers in comments. An older text form with the word `!DATA` also exists.

## What opens it

| Program | What it does |
|---|---|
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/game_boy/printer.rs) | puts the picture together from a text capture |
| [SameBoy](https://github.com/LIJI32/SameBoy/blob/ea667ad79aa28409f034b1fd6da7304e1844750d/Core/printer.c) | plays the part of the printer; it reads the packets, not the text files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pan Docs: Game Boy Printer](https://github.com/gbdev/pandocs/blob/728441ad545534989550d3f6c39782af43800b3b/src/Gameboy_Printer.md): the packets and commands, but not the packing
- [Arduino Gameboy Printer Emulator](https://github.com/mofosyne/arduino-gameboy-printer-emulator): makes the text captures
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression): the packing

## Samples

- Captures in the repository of the Arduino program: [gameboy_printer_emulator.txt](https://github.com/mofosyne/arduino-gameboy-printer-emulator/blob/43aa5ca562c1c75836bde41e1b6be113939ad20f/sample_image/gameboy_printer_emulator.txt) (21,654 bytes), [Game Boy Camera](https://github.com/mofosyne/arduino-gameboy-printer-emulator/blob/43aa5ca562c1c75836bde41e1b6be113939ad20f/research/Captures/2020-08-10_RaphaelBOICHOT/Game_Boy_Camera_gbp_dev.txt) (36,889 bytes), [Link's Awakening DX](https://github.com/mofosyne/arduino-gameboy-printer-emulator/blob/43aa5ca562c1c75836bde41e1b6be113939ad20f/research/Captures/2020-08-10_RaphaelBOICHOT/Links_awakening_DX_gbp_dev.txt) (36,619 bytes), [Pokemon Crystal](https://github.com/mofosyne/arduino-gameboy-printer-emulator/blob/43aa5ca562c1c75836bde41e1b6be113939ad20f/research/Captures/2020-08-10_RaphaelBOICHOT/Pokemon_Crystal_gbp_dev.txt) (56,746 bytes)

## Original software

- [Arduino Game Boy Printer emulator](https://github.com/mofosyne/arduino-gameboy-printer-emulator/tree/43aa5ca562c1c75836bde41e1b6be113939ad20f): the open source program that records the bytes

## Related formats

- [Game Boy tile data (2bpp)](../g/game-boy-tile-data.md): the form of the tiles

## Technical specification

**Packet.** Numbers have the low byte first.

| Size | Content |
|---|---|
| 2 | 88h 33h |
| 1 | command: 1 start, 2 print, 4 data, 0Fh ask for the state |
| 1 | 1 if the data is packed, otherwise 0 |
| 2 | length of the data |
| varies | the data |
| 2 | sum of all bytes after the first two, up to here |

The printer answers with 81h and a byte for its state.

**Data (command 4).** Up to 280h bytes: two rows of 20 tiles, each of 16 bytes in the console's own form. The paper is 160 pixels wide. The printer's memory of 8 KB holds 200 lines. A data packet without data must come before the command to print.

**Print (command 2).** Four bytes: number of sheets, margins (high half before the picture, low half after it), palette and darkness (7 bits). In the palette the lowest two bits give the shade for colour 0, the next two for colour 1 and so on; the usual value is E4h. Shade 0 is white and 3 is black. Longer pictures are printed in several parts without a margin between them.

**Packing.** A control byte *n* below 80h is followed by *n* + 1 bytes to copy. With bit 7 set, the next byte is written (*n* without bit 7) + 2 times.

## Open questions and notes

Pan Docs only guesses at the packing ("some sort of RLE"). SameBoy and the NESdev Wiki give the same rule.

## Sources

- [SameBoy: printer.c](https://github.com/LIJI32/SameBoy/blob/ea667ad79aa28409f034b1fd6da7304e1844750d/Core/printer.c)
- Date: <https://en.wikipedia.org/wiki/Game_Boy_Printer>
- [Pan Docs: Game Boy Printer](https://github.com/gbdev/pandocs/blob/728441ad545534989550d3f6c39782af43800b3b/src/Gameboy_Printer.md)
- [Arduino Gameboy Printer Emulator](https://github.com/mofosyne/arduino-gameboy-printer-emulator)
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression)
