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
needs: ["original software"]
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

### More links

- [German Wikipedia: Printfox](http://de.wikipedia.org/wiki/Printfox)
- [German Wikipedia: Pagefox](http://de.wikipedia.org/wiki/Pagefox)
- [C64-Wiki (German): Printfox](http://www.c64-wiki.de/index.php/Printfox)
- [C64-Wiki: Printfox, file formats](https://www.c64-wiki.de/wiki/Printfox) (in German)

## Samples

- <http://www.zimmers.net/anonftp/pub/cbm/c64/graphics/pictures/PrintFox/>
- [dexvert samples: printfox](https://sembiance.com/fileFormatSamples/image/printfox/)

## Original software

None recorded yet.

## Related formats

- [Hi-Eddi](../h/hi-eddi.md): an earlier program by the same author; Printfox reads its pictures and can write them

## Technical specification

The first byte tells the kind. A Pagefox file then gives its height and width in blocks of 8x8 pixels, and a text that ends with a zero byte. The black and white picture is stored block by block. In packed data the byte `9B` marks a run and is followed by the count: two bytes, low byte first, in full pictures.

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
