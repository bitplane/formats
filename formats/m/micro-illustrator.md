---
id: micro-illustrator
name: "Micro Illustrator"
also_known_as: []
kinds: ["raster"]
extensions: ["mil", "mic"]
mime_types: []
platforms: ["Commodore 64", "Atari 8-bit"]
developers: ["Island Graphics", "Koala Technologies"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Micro Illustrator"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mil", "microIllustrator"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Micro Illustrator

Pictures from Micro Illustrator, a paint program for the Commodore 64 and 8-bit Atari computers. The `.mil` files here come from the Commodore version.

## How to recognise it

Plain `.mil` files are exactly 10,022 bytes long. Packed ones can have any size. There is no signature.

Names other tools give it: `Micro Illustrator Uncompressed :mil:`.

## Versions and variants

| Kind | Computer | How it is stored |
|---|---|---|
| `.mil`, byte 7 is 0 | Commodore 64 | plain, 10,022 bytes |
| `.mil`, byte 7 is 1 | Commodore 64 | packed, in upright strips |
| `.mil`, byte 7 is 2 | Commodore 64 | packed, in the plain order |
| `.mic` | Atari 8-bit | plain |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes plain and packed `.mil` files, and Atari pictures (`.mic`) |
| XnView | named in its format list, depth unknown |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html): the sizes of `.mic` files and the colours at their end
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16879): a reader of both kinds
- [GoDot: Micro Illustrator loader](https://www.godot64.de/german/l_millu.htm): the header of the C64 files and their packing (in German)

- [A photo of the package](https://www.flickr.com/photos/loguidice/6793492013/in/photostream/)

## Samples

- [dexvert samples: mil](https://sembiance.com/fileFormatSamples/image/mil/)
- [dexvert samples: microIllustrator](https://sembiance.com/fileFormatSamples/image/microIllustrator/)

## Original software

- [Micro Illustrator for Atari](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Micro%20Illustrator), including a 1983 cartridge from Chalk Board that needs the PowerPad tablet

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

- **Commodore 64, `.mil`:** a normal 160×200 multicolour screen. Byte 7 says how it is stored: 0 plain, 1 or 2 packed. In a plain file the header is 22 bytes long.
- **Atari, `.mic`:** 40 bytes per row, 160 pixels of four colours, usually 192 rows. There is no header. Some files have four or five colours at the end.

Graph2Font writes `.mic` files of 7,680, 9,600 or 11,520 bytes, for screens that are 32, 40 or 48 bytes wide and 240 rows high. Its manual says that the last four bytes hold the colours; these are the values of the memory places 712 (background), 708, 709 and 710. RECOIL takes every `.mic` file as 40 bytes wide.

The C64 file in detail:

| Offset | Content |
|---|---|
| 0 | load address `DC 18` |
| 2 | `FF 80 69 67` |
| 6 | 20, the length of the header |
| 7 | 0, 1 or 2: how the data is stored |
| 8 | background |
| 9 | length of the screen memory, 2 bytes; 1,000 if plain |
| 11 | length of the colour memory, 2 bytes; 1,000 if plain |
| 13 | length of the bitmap, 2 bytes; 8,000 if plain |
| 15 | 1, 2 bytes; perhaps the kind of computer |
| 17 | width, 40, 2 bytes |
| 19 | height, 200, 2 bytes |
| 21 | 0 |
| 22 | screen memory, colour memory and bitmap |

In a packed file, bit 7 of a byte tells what follows, and the low 7 bits are the count. If bit 7 is set, that many plain bytes follow; if not, the next byte is repeated. If the count is 0, the real count follows in two bytes, high byte first.

With 1 at offset 7, the bitmap is stored in 40 strips, 8 pixels wide, from left to right. In each strip the 100 even lines come first, then the 100 odd ones.

## Open questions and notes

- For kind 1, GoDot's page says that only the bitmap is in strips and the colours stay in rows. RECOIL reads the colours in strips too: 25 bytes for each column, first the 13 even rows, then the 12 odd ones.
- GoDot says that the original names start with `pic.`.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Micro_Illustrator>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Micro_Illustrator), CC0
- [recoil: `recoil.fu` line 16879](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16879)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 274
- [dexvert: `src/format/image/microIllustrator.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/microIllustrator.js)
- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html)
- [A photo of the package](https://www.flickr.com/photos/loguidice/6793492013/in/photostream/)
- [GoDot: Micro Illustrator loader](https://www.godot64.de/german/l_millu.htm)
