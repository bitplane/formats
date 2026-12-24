---
id: koala-microillustrator
name: "Koala MicroIllustrator"
also_known_as: ["Micro Illustrator"]
kinds: ["raster"]
extensions: ["pic", "pix"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Koala Technologies", "Island Graphics"]
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Koala MicroIllustrator"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["koalaMicroillustrator"]
opened_by: "open tool"
status: researched
needs: []
---

# Koala MicroIllustrator

The packed picture file of Micro Illustrator, the drawing program that came with Koala Technologies' KoalaPad drawing tablet (1983) on the Atari 8-bit computers. On the Commodore 64 the tablet came with [KoalaPainter](../k/koalapainter.md).

## How to recognise it

`.pic` files start with `0xFF80C9C71A`

Names other tools give it: `Koala Micro Illustrator bitmap`.

## Versions and variants

RECOIL reads three kinds, told apart by header values: text mode (24 rows), four colours at 160 × 192, and sixteen shades at 80 × 192.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: all three kinds, packed and raw |
| view64 | decodes the picture, according to dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Pix`
- [Koala picture files](http://ftp.pigwa.net/stuff/collections/atari_forever/Tools%20-%20atr/KOALA%20PICTURE%20FILES.txt), Jiri Bernasek: every byte of the header, the packing, and faults of the original program

## Samples

- [dexvert samples: koalaMicroillustrator](https://sembiance.com/fileFormatSamples/image/koalaMicroillustrator/)

## Original software

- [Micro Illustrator](http://gury.atari8.info/software/251.php) on Atari 8-bit Forever

## Related formats

- [KoalaPainter](../k/koalapainter.md): sister program for the Commodore 64, different format

## Technical specification

Offsets as RECOIL uses them:

| Offset | Field |
|---|---|
| 0 | signature `FF 80 C9 C7` |
| 4 | length of the header, 2 bytes, low byte first; normally 26 (`1A 00`) |
| 6 | 1 |
| 7 | packing: 0 none, 1 in columns, 2 in rows |
| 8 and 20 | together choose the screen mode: byte 20 is 0 and byte 8 is `02` for text or `0E` for four colours; 1 and `0F` for sixteen shades |
| 9 | first column of the picture, in bytes; normally 0 |
| 10 | column after the last; normally `28` |
| 11 | first row; normally 0 |
| 12 | row after the last; normally `C0`. RECOIL takes it as the number of rows |
| 13–17 | five Atari colour registers, those of the memory places `2C4` to `2C8` |
| 18 | length of the file less one, 2 bytes, low byte first |
| 20–26 | always `00 00 9B 9B 9B 9B A2` in files of the original program |
| after the header | pixels, 40 bytes per row; the first byte is at the header's length plus 1 |

Packed data is a list of runs. A byte below 128 is a count, followed by the value to repeat. From 128 up, the low seven bits count bytes to copy. If the count is zero, the next two bytes hold a bigger count, high byte first. Nothing is added to the counts.

With packing 1 the bytes go down the 40 columns one by one. In each column first come rows 0, 2, 4 and so on, then rows 1, 3, 5. With packing 2 they go along the rows.

A `.pix` file can hold the same picture behind 4 more bytes: `1B 4D`, then the length of the rest of the file as 2 bytes, low byte first. The Koala picture, with its own signature, starts at offset 4. RECOIL reads such files; the program they come from is not known.

## Open questions and notes

- Jiri Bernasek says that byte 8 is always `0E`. RECOIL also knows `02` and `0F`, and takes byte 20 as part of the screen mode.
- He also found faults in the original program: it skips one byte too many after a longer header, and with packing 0 it writes rubbish in front of the picture. The program always saves the whole screen, but its format allows a part of it.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Koala_MicroIllustrator>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Koala_MicroIllustrator), CC0
- [dexvert: `src/format/image/koalaMicroillustrator.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/koalaMicroillustrator.js)
- [recoil: `recoil.fu` line 17065](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17065)
- <https://en.wikipedia.org/wiki/KoalaPad>
- [Koala picture files](http://ftp.pigwa.net/stuff/collections/atari_forever/Tools%20-%20atr/KOALA%20PICTURE%20FILES.txt)
