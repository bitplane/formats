---
id: janome-jef-embroidery
name: "Janome JEF and JEF+ embroidery"
also_known_as: ["JEF", "JEF+", "Janome NH10000 Sewing Machine Stitch"]
kinds: ["vector"]
extensions: ["jef", "jef+"]
mime_types: []
platforms: []
developers: ["Janome"]
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Janome JEF and JEF+ embroidery

A pattern for a Janome home embroidery machine, stored stitch by stitch, with the numbers of Janome's own thread colours. `.jef+` holds two or more such patterns that were put together in the machine and can still be moved apart.

## How to recognise it

There is no mark. The first number, the place of the first stitch, must lie just behind the two lists of colours: 116 plus 8 for each colour, or 22 more in a JEF+. A JEF+ has the text `JANOME` in those 22 bytes. From byte 8 on there is a date in digits.

[TrID](https://mark0.net/soft-trid-deflist-j.html) has a pattern for "Janome NH10000", which wants the value 10 at byte 4. Many programs write 20 there, so it misses their files.

## Versions and variants

| Ending | What it is |
|---|---|
| `.jef` | one pattern |
| `.jef+` | two or more patterns from the machine's edit mode, each still movable. Janome Australia names the Memory Craft 15000, 14000, 12000, 11000 SE, 9900, 500E and 400E, the MB-4 and MB-7 and the Skyline S9 as machines that write it |

Older machines (Memory Craft 10000, 9700, 9500, 370E, 350E, 300E and 200E) take only `.jef`.

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read and write `.jef`; of a JEF+ they read the first pattern |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes `.jef` |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists `.jef` and `.jef+` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by Janome was found. These are the work of others:

- [KDE: Janome Embroidery Format](https://community.kde.org/index.php?title=Projects/Liberty/File_Formats/Janome_Embroidery_Format&oldid=108225): header, hoops, colours and JEF+
- [EduTechWiki: Embroidery format JEF](https://web.archive.org/web/20250608035515/https://edutechwiki.unige.ch/en/Embroidery_format_JEF) (archived)
- [embroidery-ksy: `janome_jef`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/janome_jef/README.md): checked against files of four programs
- [Janome Australia: saving files for Janome machines](https://janome.com.au/saving-files-for-janome-embroidery-machines/): which machine takes which ending

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 24 `.jef` and 5 `.jef+` files

## Original software

- Janome's programs for its machines. [Horizon Link Suite 1.31](https://archive.org/details/horizon-link-suite-v-1.31) and [Customizer 10000 Plus](https://archive.org/details/c-10-kplusinstruction) are at the Internet Archive

## Related formats

- [Janome SEW](../j/janome-sew-embroidery.md): the older format, with the same stitches
- [Janome JPX](../j/janome-jpx-embroidery.md): stitches with a background picture
- [Janome CLF](../j/janome-clf-embroidery.md) and [Janome PTN](../j/janome-ptn-embroidery.md): other files by Janome

## Technical specification

Numbers have their low byte first. Lengths are in tenths of a millimetre.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the first stitch |
| 4 | 4 | not known: 20 in files from Janome's programs, Premier+ and pystitch, 10 from Wings My Editor, 1 in its `.jef+` |
| 8 | 14 | date and time as digits, `YYYYMMDDHHMMSS` |
| 22 | 1 | by EduTechWiki a letter for the machine and its version, such as `m` for the 12000 or `s` for the 200; often 0 |
| 23 | 1 | not known; 32 or 0 |
| 24 | 4 | number of colours, *n* |
| 28 | 4 | length of the stitches in units of 2 bytes, with the end |
| 32 | 4 | hoop |
| 36 | 16 | how far the pattern reaches from its start: left, top, right, bottom |
| 52 | 16 | room left to the edge of a 110 × 110 mm hoop, in the same order; all −1 if the pattern doesn't fit |
| 68 | 16 | the same for 50 × 50 mm |
| 84 | 16 | the same for 140 × 200 mm |
| 100 | 16 | the same for one more hoop; in all samples a copy of the one before |
| 116 | 4 × *n* | thread numbers |
| then | 4 × *n* | 13 for each colour |
| then | 22 | only in a JEF+: 8 zero bytes, `JANOME` and 2 zero bytes, the number 1, and 2 zero bytes. KDE's notes have 24 bytes here, with a last number that gives the place of the data after the stitches |
| then | | stitches |

### Stitches

A stitch is 2 signed bytes: across and up. A first byte of `80` is a command:

| Bytes | Meaning |
|---|---|
| `80 01` *x y* | next thread; *x* and *y* are 0 in all samples |
| `80 02` *x y* | move without a stitch. With 0 and 0 it is a cut for EduTechWiki and pystitch |
| `80 10` | end |

libembroidery takes any other odd command as a change of thread, and 4 and 6 as a cut.

### Hoops

The sources don't agree:

| Number | KDE notes | EduTechWiki, pystitch | libembroidery |
|---|---|---|---|
| 0 | 126 × 110 mm (A) | 110 × 110 mm | 126 × 110 mm |
| 1 | 50 × 50 mm (C) | 50 × 50 mm | 110 × 110 mm |
| 2 | 140 × 200 mm (B) | 140 × 200 mm | 50 × 50 mm |
| 3 | 126 × 110 mm (F) | 126 × 110 mm | 140 × 200 mm |
| 4 | 230 × 200 mm (D) | 200 × 200 mm | 230 × 200 mm |

Premier+ writes 6.

### Behind the stitches in a JEF+

2 zero bytes, thirteen 4-byte numbers, then a complete second JEF without the 22 extra bytes. The sixth of the thirteen is the length of that second file. In the samples the others are always 1, 1, 36, 59598, 0, then 0, 0, 100, 0, 0, 0, 0.

### Thread colours

The number in the file stands for one of Janome's threads. The two lists that were found hold the same 78 threads in a different order, so the same file gets other colours. EduTechWiki and libembroidery have pystitch's order with other shades and a few other names. Each cell has Janome's number for the thread, its name and its colour.

| Number | [pystitch](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/EmbThreadJef.py) | [KDE notes](https://community.kde.org/index.php?title=Projects/Liberty/File_Formats/Janome_Embroidery_Format&oldid=108225) |
|---|---|---|
| 1 | 002 Black `000000` | 002 Black `000000` |
| 2 | 001 White `FFFFFF` | 001 White `F0F0F0` |
| 3 | 204 Yellow `FFFF17` | 239 Sunflower `FFCC00` |
| 4 | 203 Orange `FF6600` | 254 Hazel `E6651E` |
| 5 | 219 Olive Green `2F5933` | 264 Green Dust `C4E39D` |
| 6 | 226 Green `237336` | 226 Green `237336` |
| 7 | 217 Sky `65C2C8` | 232 Navy Blue `071650` |
| 8 | 208 Purple `AB5A96` | 250 Emerald Green `4CB58F` |
| 9 | 201 Pink `F669A0` | 201 Pink `F669A0` |
| 10 | 225 Red `FF0000` | 202 Vermilion `FF4720` |
| 11 | 214 Brown `B1704E` | 236 Cinnamon `E2A188` |
| 12 | 207 Blue `0B2F84` | 252 Dark Gray `595B61` |
| 13 | 003 Gold `E4C35D` | 003 Gold `E4C35D` |
| 14 | 205 Dark Brown `481A05` | 261 Violet Blue `6231BD` |
| 15 | 209 Pale Violet `AC9CC7` | 219 Olive Green `2F5933` |
| 16 | 210 Pale Yellow `FCF294` | 212 Peach `FAB381` |
| 17 | 211 Pale Pink `F999B7` | 211 Pale Pink `F999B7` |
| 18 | 212 Peach `FAB381` | 256 Salmon `F09C96` |
| 19 | 213 Beige `C9A480` | 268 Olive Drab `A39166` |
| 20 | 215 Wine Red `970533` | 215 Wine Red `970533` |
| 21 | 216 Pale Sky `A0B8CC` | 209 Pale Violet `AC9CC7` |
| 22 | 218 Yellow Green `7FC21C` | 217 Sky `65C2C8` |
| 23 | 220 Silver Gray `E5E5E5` | 220 Silver Gray `E5E5E5` |
| 24 | 221 Gray `889B9B` | 216 Pale Sky `A0B8CC` |
| 25 | 227 Pale Aqua `98D6BD` | 227 Pale Aqua `98D6BD` |
| 26 | 228 Baby Blue `B2E1E3` | 207 Blue `0B2F84` |
| 27 | 229 Powder Blue `368BA0` | 229 Powder Blue `98F3FE` |
| 28 | 230 Bright Blue `4F83AB` | 228 Baby Blue `B2E1E3` |
| 29 | 231 Slate Blue `386A91` | 244 Cardinal Red `FF0927` |
| 30 | 232 Navy Blue `071650` | 262 Blue Ink `14329C` |
| 31 | 233 Salmon Pink `F999A2` | 242 Burgundy `A80043` |
| 32 | 234 Coral `F9676B` | 203 Orange `FF6600` |
| 33 | 235 Burnt Orange `E3311F` | 234 Coral `FF6048` |
| 34 | 236 Cinnamon `E2A188` | 237 Umber `B59474` |
| 35 | 237 Umber `B59474` | 210 Pale Yellow `FDF5B5` |
| 36 | 238 Blond `E4CF99` | 238 Blond `F5DB8B` |
| 37 | 239 Sunflower `FFCB00` | 272 Old Gold `C79732` |
| 38 | 240 Orchid Pink `E1ADD4` | 221 Gray `889B9B` |
| 39 | 241 Peony Purple `C3007E` | 208 Purple `AB5A96` |
| 40 | 242 Burgundy `80004B` | 240 Orchid Pink `FFBDE3` |
| 41 | 243 Royal Purple `540571` | 241 Peony Purple `C3007E` |
| 42 | 244 Cardinal Red `B10525` | 225 Red `FF0000` |
| 43 | 245 Opal Green `CAE0C0` | 266 Floral Pink `EE71AF` |
| 44 | 246 Moss Green `899856` | 246 Moss Green `608541` |
| 45 | 247 Meadow Green `5C941A` | 247 Meadow Green `609418` |
| 46 | 248 Dark Green `003114` | 245 Opal Green `C6EECB` |
| 47 | 249 Aquamarine `5DAE94` | 249 Aquamarine `5BD2B5` |
| 48 | 250 Emerald Green `4CBF8F` | 204 Yellow `FFFF17` |
| 49 | 251 Peacock Green `007772` | 251 Peacock Green `04917B` |
| 50 | 252 Dark Gray `595B61` | 260 Dark Sepia `5C2625` |
| 51 | 253 Ivory White `FFFFF2` | 253 Ivory White `FFFFDC` |
| 52 | 254 Hazel `B15818` | 235 Burnt Orange `FF5A27` |
| 53 | 255 Toast `CB8A07` | 257 Cocoa Brown `A76C3D` |
| 54 | 256 Salmon `986C80` | 214 Brown `9C6445` |
| 55 | 257 Cocoa Brown `98692D` | 258 Sienna `B45A30` |
| 56 | 258 Sienna `4D3419` | 205 Dark Brown `481A05` |
| 57 | 259 Sepia `4C330B` | 269 Meadow `0C8918` |
| 58 | 260 Dark Sepia `33200A` | 230 Bright Blue `70A9E2` |
| 59 | 261 Violet Blue `523A97` | 231 Slate Blue `1D5478` |
| 60 | 262 Blue Ink `0D217E` | 263 Solar Blue `165FA7` |
| 61 | 263 Sola Blue `1E77AC` | 218 Yellow Green `7FC21C` |
| 62 | 264 Green Dust `B2DD53` | 248 Dark Green `06480D` |
| 63 | 265 Crimson `F33689` | 267 Wine `843154` |
| 64 | 266 Floral Pink `DE649E` | 265 Crimson `FD33A3` |
| 65 | 267 Wine `984161` | 233 Salmon Pink `FFBBBB` |
| 66 | 268 Olive Drab `4C5612` | 270 Mustard `F7F297` |
| 67 | 269 Meadow `4C881F` | 206 Bright Green `00B552` |
| 68 | 270 Mustard `E4DE79` | 275 Canary Yellow `FCF121` |
| 69 | 271 Yellow Ocher `CB8A1A` | 255 Toast `E6965A` |
| 70 | 272 Old Gold `CBA21C` | 213 Beige `D7BDA4` |
| 71 | 273 Honey Dew `FF9805` | 273 Honey Dew `FF9D00` |
| 72 | 274 Tangerine `FCB257` | 274 Tangerine `FFBA5E` |
| 73 | 275 Canary Yellow `FFE505` | 222 Ocean Blue `0257B5` |
| 74 | 202 Vermilion `F0331F` | 259 Sepia `6E3937` |
| 75 | 206 Bright Green `1A842D` | 243 Royal Purple `540571` |
| 76 | 222 Ocean Blue `386CAE` | 271 Yellow Ocher `CC9900` |
| 77 | 223 Beige Gray `E3C4B4` | 223 Beige Gray `D0BAB0` |
| 78 | 224 Bamboo `E3AC81` | 224 Bamboo `E3BE81` |

0 means no thread; pystitch takes it as a stop.

## Open questions and notes

- Which list of threads is right hasn't been settled here.
- pystitch takes any number modulo the length of its list and doesn't say when a number is too high.
- Programs write the four edges in different ways: Premier+ uses another order for the hoops, and one unnamed program in the sample set puts 0, 0, width and height.
- Files written by pystitch aren't centred in the hoop ([103](https://github.com/inkstitch/pystitch/issues/103), [46](https://github.com/inkstitch/pystitch/issues/46)).
- By a remark in pystitch, a Memory Craft 400E cuts the thread only after three moves in a row.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".JEF (Janome/Elna/Kenmore)")
- [KDE: Janome Embroidery Format](https://community.kde.org/index.php?title=Projects/Liberty/File_Formats/Janome_Embroidery_Format&oldid=108225)
- [EduTechWiki: Embroidery format JEF](https://web.archive.org/web/20250608035515/https://edutechwiki.unige.ch/en/Embroidery_format_JEF)
- [embroidery-ksy: `janome_jef`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/janome_jef/README.md)
- [pystitch: `JefReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/JefReader.py), [`JefWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/JefWriter.py) and [`EmbThreadJef.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/EmbThreadJef.py)
- [libembroidery: `format-jef.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-jef.c)
- [Janome Australia: saving files for Janome machines](https://janome.com.au/saving-files-for-janome-embroidery-machines/)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm); [limits](https://www.embird.net/manual/0300formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [TrID: definitions, J](https://mark0.net/soft-trid-deflist-j.html)
