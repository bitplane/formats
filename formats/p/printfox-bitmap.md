---
id: printfox-bitmap
name: "Printfox bitmap"
also_known_as: ["C64 Pagefox"]
kinds: ["raster"]
extensions: ["bs", "pg", "gb", "bin"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Hans Haberl (program), Scanntronik (publisher)"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Printfox bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printfox"]
opened_by: "open tool"
status: researched
needs: []
---

# Printfox bitmap

Printfox (or Printfox/Pagefox) bitmap is a raster graphics format associated with the Printfox and Pagefox desktop publishing programs for the Commodore 64. Most of the information about it is in German.

There are at least 3 formats of Printfox/Pagefox images. All are RLE-encoded:

.GB with resolution 640x400, the first byte is 'G' (0x47)

.BS with resolution 320x200, the first byte is 'B' (0x42)

.PG with resolution 8x8 up to 640x800, the first byte is 'P' (0x50)

## How to recognise it

Names other tools give it: `PrintFox/Pagefox bitmap`, `Printfox/Pagefox :prx:`.

## Versions and variants

| First byte | Extension | Picture |
|---|---|---|
| `B` | `.bs` | one screen, 320x200 |
| `G` | `.gb` | whole picture, 640x400 |
| `P` | `.pg` | Pagefox, up to 640x800 |

Printfox came out in 1986; the last version, 1.2, is from 1987.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | reads all three kinds; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Editor Desktop](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor_Desktop)

## Documentation

- [GoDot: Printfox and Pagefox loader](https://www.godot64.de/german/l_pfoxs.htm): the parts of the three kinds and the packing (in German)

### More links

- [German Wikipedia: Printfox](http://de.wikipedia.org/wiki/Printfox)
- [German Wikipedia: Pagefox](http://de.wikipedia.org/wiki/Pagefox)
- [C64-Wiki (German): Printfox](http://www.c64-wiki.de/index.php/Printfox)
- [C64-Wiki: Printfox, file formats](https://www.c64-wiki.de/wiki/Printfox) (in German)

## Samples

- <http://www.zimmers.net/anonftp/pub/cbm/c64/graphics/pictures/PrintFox/>
- [dexvert samples: printfox](https://sembiance.com/fileFormatSamples/image/printfox/)

## Original software

- [Printfox 1.1](https://archive.org/details/d64_Printfox_v1.1_1986_Scanntronik_de_o) (Scanntronik, 1986): German
- [Printfox 1.2, first file](https://archive.org/details/d64_Printfox_v1.2_1987_Scanntronik_de_File_1_of_2) and [second file](https://archive.org/details/d64_Printfox_v1.2_1987_Scanntronik_de_File_2_of_2) (Scanntronik, 1987): German
- [Printfox 1.2, side A](https://archive.org/details/d64_Printfox_v1.2_1987_Scanntronik_cs_Side_A) and [side B](https://archive.org/details/d64_Printfox_v1.2_1987_Scanntronik_cs_Side_B) (1987): Czech
- [Printfox](https://archive.org/details/d64_Printfox_PL_1986_Scanntronik_pl) (1986): Polish

## Related formats

- [Hi-Eddi](../h/hi-eddi.md): an earlier program by the same author; Printfox reads its pictures and can write them

## Technical specification

The files have no load address. The first byte tells the kind.

- `B`: the picture follows at once, 40 × 25 squares of 8 × 8 pixels.
- `G`: the picture follows at once, 80 × 50 squares.
- `P`: the second byte is the height and the third the width, both in squares. Then comes a part that ends with a zero byte. GoDot says that it starts with `K` and holds the outline of the layout; its details aren't described. The picture follows after the zero.

The picture is stored square by square, 8 bytes from top to bottom for each, one bit for each pixel. A set bit is black, unlike in most C64 bitmaps.

It is packed: the byte `9B` is followed by a count and the byte to repeat. Other bytes stand for themselves. In `B` and `G` files the count has two bytes, low byte first. In `P` files it has one byte, and 0 means 256.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Printfox_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Printfox_bitmap), CC0
- [dexvert: `src/format/image/printfox.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/printfox.js)
- [recoil: `recoil.fu` line 10523](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10523)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 370
- <https://www.c64-wiki.de/wiki/Printfox>
- <https://de.wikipedia.org/wiki/Printfox>
- [GoDot: Printfox and Pagefox loader](https://www.godot64.de/german/l_pfoxs.htm)
- [German Wikipedia: Printfox](http://de.wikipedia.org/wiki/Printfox)
- [German Wikipedia: Pagefox](http://de.wikipedia.org/wiki/Pagefox)
- [C64-Wiki (German): Printfox](http://www.c64-wiki.de/index.php/Printfox)
