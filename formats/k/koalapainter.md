---
id: koalapainter
name: "KoalaPainter"
also_known_as: ["Koala Paint"]
kinds: ["raster"]
extensions: ["koa", "gg", "gig", "kla"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Audio Light", "Koala Technologies"]
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "KoalaPainter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["koalaPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# KoalaPainter

KoalaPainter was the paint program sold with the KoalaPad drawing tablet. This page is about the picture file of the Commodore 64 version, written by Audio Light and released in 1983. It became a common picture format on that computer, with a plain form and a packed form.

## How to recognise it

Files begin with bytes `0x00 0x60` (representing the memory address at which the bitmap would normally be loaded).

Names other tools give it: `Koala Paint`, `Koala Paint (Compressed) :gg:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| KoalaPainter (C64) | 1983 | Plain file, 10,003 bytes | [Wikipedia](https://en.wikipedia.org/wiki/KoalaPad), [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KoalaPainter) |
| KoalaPainter II (C64) | 1984 | Whether the file changed was not found | [Wikipedia](https://en.wikipedia.org/wiki/KoalaPad) |
| Packed (`.gg`) | not given | Same data with run lengths | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10838) |
| No load address (10,001 bytes) | not given | The first two bytes are missing | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10838) |

The program sold for Atari 8-bit computers used [another format](../k/koala-microillustrator.md).

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: plain and packed |
| XnView | named in its format list, depth unknown |
| FreeImage | reads, according to the ArchiveTeam wiki; perhaps only the plain form |
| GrafX2 | reads and writes C64 pictures, `.koa` among them |
| Konvertor, Tom's Editor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: where each part lies in memory, for this and many other Commodore 64 formats. The page on codebase64.org is gone, and that address now leads to an unrelated site
- [GoDot: Koala loader](https://www.godot64.de/german/l_koala.htm): the parts of the file, its name on disk and the packed form (in German)

### More links

- [KoalaPad](https://en.wikipedia.org/wiki/KoalaPad)
- [The 8-Bit Guy: The KoalaPad - How we used to create graphics](https://www.youtube.com/watch?v=0JXi1WSSfHw) (video)

## Samples

- <http://cbmfiles.com/genie/HiResGraphicsListing.php>
- <http://whatis.rest7.com/how-to-open-koa-file>
- <http://whatis.rest7.com/how-to-open-koa-file>
- <https://tomseditor.com/gallery/?platform=commodore&format=multicolor>
- [dexvert samples: koalaPaint](https://sembiance.com/fileFormatSamples/image/koalaPaint/)

## Original software

None recorded yet.

## Related formats

- [Koala MicroIllustrator](../k/koala-microillustrator.md): the Atari version's format
- Many other C64 paint programs store the same three blocks in another order or at another address

## Technical specification

A 320 × 200 screen in the C64's multicolour mode, so 160 × 200 double-width pixels:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | load address `00 60` |
| 2 | 8,000 | bitmap, 8 bytes per 8 × 8 cell |
| 8,002 | 1,000 | screen memory: two colours per cell |
| 9,002 | 1,000 | colour memory: a third colour per cell |
| 10,002 | 1 | background colour |

In the bitmap, two bits are a pixel, the highest on the left: 00 is the background colour, 01 the upper half of the byte in screen memory, 10 its lower half, 11 the lower half of the byte in colour memory. A cell's 8 bytes are its rows from top to bottom, and cells go from left to right.

The packed form keeps the load address and packs the other 10,001 bytes as one stream: `FE`, value, count stands for a run, and any other byte stands for itself. Nothing is added to the count.

The file goes to `$6000` to `$8710` in memory. On disk its name starts with the character 129 and `PIC `, and is filled up to 15 characters; the file takes 40 blocks, says GoDot's page. The names of packed files start with `GG`. The program itself only saves plain files.

Other programs use the same layout with another load address or a few more bytes: [Interpaint](../i/interpaint.md), [Create with Garfield](../c/c64-create-with-garfield.md) and [Run Paint](../r/run-paint.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KoalaPainter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KoalaPainter), CC0
- [dexvert: `src/format/image/koalaPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/koalaPaint.js)
- [recoil: `recoil.fu` line 10838](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10838)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 238
- [GrafX2's format table](https://gitlab.com/GrafX2/grafX2/-/raw/90d4d149424a8f96a9ce9ad371d6400b66974db7/src/loadsave.c)
- <https://en.wikipedia.org/wiki/KoalaPad>
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Koala loader](https://www.godot64.de/german/l_koala.htm)
- [The 8-Bit Guy: The KoalaPad - How we used to create graphics](https://www.youtube.com/watch?v=0JXi1WSSfHw)
