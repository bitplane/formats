---
id: extended-degas-image
name: "Extended DEGAS image"
also_known_as: ["Atari Falcon Fuckpaint (PI4, PI7, PI9)"]
kinds: ["raster"]
extensions: ["pi4", "pi5", "pi6", "pi7", "pi8", "pi9"]
mime_types: []
platforms: ["Atari TT", "Atari Falcon"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Extended DEGAS image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["degasExtended"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Extended DEGAS image

Extended DEGAS image is the name we're using for a collection of raster graphics formats associated with Atari TT and Atari Falcon computers, characterized by file extensions .PI4 through .PI9. This file extension pattern is no doubt inspired by the original [DEGAS image formats](../d/degas-image.md), and some of the formats are clearly based on the DEGAS formats.

[Ed. note: This article maybe ought to be divided into two or more separate articles, but we don't have enough information about these formats to do that very well.]

## How to recognise it

Names other tools give it: `deark: fpaint_pi9`, `deark: atari_pi7`, `deark: fpaint_pi4`.

## Versions and variants

See the table under "Technical specification". RECOIL also reads `.pi5` and `.pi6`, and tells `.pi4`, `.pi7` and `.pi9` files by their size.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: all the extensions; read only |
| deark | decodes the picture: `.pi4`, `.pi7` and `.pi9` files from the Falcon |
| Konvertor, Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [View ST/TT](http://cd.textfiles.com/crawlycrypt1/graphics/view132/)
  - [viewttst.txt](http://cd.textfiles.com/crawlycrypt1/graphics/view132/viewttst.txt) - Defines PI4, PI5. (Also refers to "PI0" format, but that might be a clerical error that should be "PI1".)
- [Fuckpaint](http://cd.textfiles.com/suzybatari1/falcon/fpaint/)
- [The Atari A to Z format list](http://cd.textfiles.com/atarilibrary/atari_cd10/DISKS/AC10DISK/ATOZBOOK/APPEND_D.TXT) - Confirms that PI5, PI7, PI8 exist.
- [Atari-Forum Wiki: DEGAS](https://temlib.org/AtariForumWiki/index.php/DEGAS_file_format): the TT kinds in the words of their author
- [Atari-Forum Wiki: FuckPaint](https://temlib.org/AtariForumWiki/index.php/FuckPaint_file_format): the Falcon kinds PI4 and PI9

## Samples

- [RECOIL's examples.zip](http://recoil.sourceforge.net/examples.zip) → *.PI4, *.PI9
- <http://cd.textfiles.com/atarilibrary/atari_cd07/DISKMAGS/ONLINE/ONLINE_2/>
- <http://cd.textfiles.com/atarilibrary/atari_cd07/DISKMAGS/DBAMAG/DBAMAG12/PICTURES/>
- [menu2.pi4](http://cd.textfiles.com/suzybatari1/falcon/fpaint/menu2.pi4)
- [escp05.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/escp05.zip) → *.PI9
- [dexvert samples: degasExtended](https://sembiance.com/fileFormatSamples/image/degasExtended/)

## Original software

- [View ST/TT 1.32](http://cd.textfiles.com/crawlycrypt1/graphics/view132/), Atari; the source of some of these kinds

## Related formats

- [DEGAS image](../d/degas-image.md): the original formats, `.pi1` to `.pi3`

## Technical specification

From RECOIL: Falcon files have a palette of 256 colours with 4 bytes each (1,024 bytes: red, green, an unused byte, blue), then the picture in 8 bitplanes. There is no header. Files of 65,024 bytes have 320 × 200 pixels, 77,824 bytes 320 × 240, and 308,224 bytes 640 × 480.

TT files have 2 bytes for the kind (`00 07`, `00 04` or `00 06`), then 2 bytes for each colour, and then the bitplanes. `00 06` is 1280 × 960 pixels in black and white, 153,606 bytes, with two colours that RECOIL doesn't use.

What the ArchiveTeam wiki says:

### Formats

| Format name | Format details | Ext. | Signature | File size | Remarks |
|---|---|---|---|---|---|
| View ST/TT "TT-Low" | 320×480(?), 256 colors, 16 bits/color | .PI4 | `00 07` | 154114 |  |
| Fuckpaint PI4 (Falcon) | 320×240, 256 colors, 32 bits/color | .PI4 | (none) | 77824 |  |
| View ST/TT "TT-Medium" | 640×480(?), 16 colors, 16 bits/color | .PI5 | `00 04` | 153634 |  |
| ? | ? | .PI6 | ? | ? |  |
| TT high resolution | ? | .PI7 | ? | ? | There might be just one PI7 format. |
| ? | 640×480, 256 colors, 32 bits/color | .PI7 | (none) | 308224 |  |
| TT low resolution | ? | .PI8 | ? | ? |  |
| Fuckpaint PI9 (Falcon) | 320×200, 256 colors, 32 bits/color | .PI9 | (none) | 77824 or 65024 | With 77824 bytes the same as PI4; the ArchiveTeam wiki says that only the first 200 rows are used, but RECOIL shows all 240. |

PI4 and PI5 formats come from a program named View ST/TT (a.k.a. ViewST/TT).

PI9 and a different PI4 format originated with a paint program unfortunately named Fuckpaint.

The origin of the other formats, and the total number of formats, is unknown.

### Compression

No internal data compression is known to be used for any of the formats (the logical .PC4 through .PC9 file extensions have not been observed). But sometimes the entire file is compressed, for example with [Pack-Ice](https://fileformats.archiveteam.org/wiki/Pack-Ice).

#### Where the kinds come from

By the Atari-Forum Wiki, Conny Pettersson of Unit Seventeen proposed the TT kinds in a text that came with View ST. `00 07` (PI4) has 256 colours and `00 04` (PI5) has 16; the bitmap has 153,600 bytes in both. He used the ending PI0 for the ordinary low resolution. The wiki gives the Falcon kind 77,824 bytes for both PI4 and PI9.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Extended_DEGAS_image), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 594
- [recoil: `recoil.fu` line 14663](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14663)
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [View ST/TT](http://cd.textfiles.com/crawlycrypt1/graphics/view132/)
- [viewttst.txt](http://cd.textfiles.com/crawlycrypt1/graphics/view132/viewttst.txt)
- [Fuckpaint](http://cd.textfiles.com/suzybatari1/falcon/fpaint/)
- [The Atari A to Z format list](http://cd.textfiles.com/atarilibrary/atari_cd10/DISKS/AC10DISK/ATOZBOOK/APPEND_D.TXT)
- [Atari-Forum Wiki: DEGAS](https://temlib.org/AtariForumWiki/index.php/DEGAS_file_format)
- [Atari-Forum Wiki: FuckPaint](https://temlib.org/AtariForumWiki/index.php/FuckPaint_file_format)
