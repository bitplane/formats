---
id: kiss-cel
name: "KiSS CEL"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cel", "kcf"]
mime_types: []
platforms: ["NEC PC-98", "others"]
developers: ["K.O.S."]
first_released: "1991"
date_basis: "sourced; the first KiSS viewer, March 1991"
registry_ids:
  just_solve: "KiSS CEL"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kissCel"]
opened_by: "open tool"
status: researched
needs: []
---

# KiSS CEL

KiSS CEL is a raster image file format associated with Kisekae Set System, a game(?) that involves making computerized "paper" dolls. Much of the information about it is in Japanese.

Its name has many variations. "KiSS" may instead be "KIS" or "KiSS/GS" (GS is the name of the specification), "CEL" may instead be "cell", and the words may be capitalized in any conceivable way.

The original KiSS graphics format uses two files for each image: a .CEL file containing the bitmap, and a (possibly shared) .KCF file containing the color palette. KCF files are also known as KiSS color files.

A KiSS doll is composed of multiple CEL files and (if necessary) KCF files, along with at least one [CNF](https://fileformats.archiveteam.org/wiki/KiSS_CNF) "configuration" script, and possibly other files, usually archived in an [LZH](https://fileformats.archiveteam.org/wiki/LHA) or [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) file.

## How to recognise it

CEL and KCF files begin with a 4-byte ASCII signature: "`KiSS`".

Following that:
- 4-bit CEL files have bytes `0x20 0x04`.
- 8-bit CEL files have `0x20 0x08`.
- CKiSS files have `0x21 0x20` or `0x20 0x20`.
- KCF files have `0x10`.

Names other tools give it: `KiSS CEL bitmap`, `KISS/GS`, `KiSS Cel :cel:`, `image/x-kiss-cel`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Original | March 1991 | No header: 16-bit width, height, then 4-bit pixels. Palettes of 4,096 possible colours, also without a header | [KiSS/GS document](http://otakuworld.com/kiss/download/kissfrmt.txt) |
| KiSS/GS1 to GS4 | not given | 32-byte headers added; 256 colours from GS2; palettes up to 24-bit; several palettes per doll; screens up to 768 × 480 from GS3 (draft) | [KiSS/GS document](http://otakuworld.com/kiss/download/kissfrmt.txt) |
| Cherry KiSS (CKiSS) | not given | 32-bit pictures with real transparency, no palette file | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KiSS_CEL) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| XnView | named in its format list, depth unknown |
| GIMP | reads and writes `.cel`, with the palette from a `.kcf` file |
| GrafX2 | reads and writes `.cel` and `.kcf` |
| Konvertor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [English translation of KiSS/GS](http://otakuworld.com/kiss/download/kissfrmt.txt)
- The English text above is an abridged translation of the Japanese original, `kissgs.doc`.

### More links

- [Kisekae Set System](https://en.wikipedia.org/wiki/Kisekae_Set_System)
- [The Big KiSS Page](http://otakuworld.com/kiss/)
- [What is KiSS](http://www.followtheowl.com/kiss.htm)
- [KiSS: Paper dolls for your computer](http://tigger.orpheusweb.co.uk/KISS/)

## Samples

- <http://otakuworld.com/kiss/free.htm>
- <http://www.followtheowl.com/dir/dl5.htm>
- [dexvert samples: kissCel](https://sembiance.com/fileFormatSamples/image/kissCel/)

## Original software

- [List of KiSS viewers](http://otakuworld.com/index.html?/kiss/viewers.htm)

## Related formats

- [LHA](https://fileformats.archiveteam.org/wiki/LHA) and ZIP: how dolls are packed for sharing
- KiSS CNF: the text file that says how the pictures are stacked and moved

## Technical specification

Little-endian. A `.cel` file:

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | `KiSS` |
| 4 | 1 | `20` for a picture (`21` in some CKiSS files) |
| 5 | 1 | bits per pixel: 4 or 8 (32 in CKiSS) |
| 8 | 2 + 2 | width, height |
| 12 | 2 + 2 | x and y offset, so parts of a doll line up |
| 32 | | uncompressed pixels, top row first; with 4 bits, the left pixel is in the high half and odd widths are padded |

Pixel value 0 is transparent.

A `.kcf` file has `KiSS`, `10`, bits per colour (12 or 24), then at offset 8 the number of colours per palette (up to 256) and the number of palettes (up to 10). Colours start at offset 32: 3 bytes each, or 2 bytes packed as red-blue, zero-green.

Files that don't start with `KiSS` use the original layout without a header.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KiSS_CEL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KiSS_CEL), CC0
- [dexvert: `src/format/image/kissCel.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kissCel.js)
- [abydos' format list](http://snisurset.net/code/abydos/)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 236
- [GIMP: `file-cel.c`](https://github.com/GNOME/gimp/blob/233bea6bac344e16e7d70f4cee4d2356c072d529/plug-ins/common/file-cel.c)
- [GrafX2: `loadsave.c`](https://gitlab.com/GrafX2/grafX2/-/raw/90d4d149424a8f96a9ce9ad371d6400b66974db7/src/loadsave.c)
