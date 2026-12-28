---
id: slg-system-alb
name: "SLG System ALB picture"
also_known_as: ["ALB1"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["alb"]
mime_types: []
platforms: ["Windows"]
developers: ["Gesen 18"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# SLG System ALB picture

A packed picture of SLG System, a Japanese game engine. After unpacking it is a normal PNG, DDS or JPEG file.

## How to recognise it

The file starts with `ALB1`. SLGSystemDataTool gives the first bytes as `ALB1.21` and a zero byte. At 0x10 is `PH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [SLGSystemDataTool](https://github.com/TesterTesterov/SLGSystemDataTool) | unpacks and packs it |
| [asmodean's alb2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/alb2png.html) | unpacks it; it came with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageALB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Slg/ImageALB.cs)
- [SLGSystemDataTool, `SLG_Images.py`](https://github.com/TesterTesterov/SLGSystemDataTool/blob/57a0bc753eca2e599bc22b40b745779388b681c7/SLG_Images.py): reading and writing
- [asmodean's page on alb2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/alb2png.html): the date of the tool and the products it was made for

## Samples

None recorded yet.

## Original software

The files belong to games for Windows by Ge-sen18 (げーせん18) and unicorn-a. No full game was found at archive.org. The makers' own updates are kept in the web archive; what is in them was not looked at.

- 詩篇Ⅱ (Shihen II, 2009), update 1.01a: [page](http://web.archive.org/web/20201110110729/http://www.unicorn-a.com/download/gesen18/shihen2.html), [file](http://web.archive.org/web/20201110110859/http://www.unicorn-a.com/download/gesen18/data/shihen2v101a.exe)
- More updates, such as 三極姫 (Sangoku Hime, 2010), update 1.02a: [page](http://web.archive.org/web/20201110113030/http://www.unicorn-a.com/download/gesen18/sangokus.html), [file](http://web.archive.org/web/20201110113328/http://www.unicorn-a.com/download/gesen18/data/sangokuhimev102as.exe)

asmodean's tool was made for 詩篇69 and 詩篇Ⅱ.

## Related formats

- [SLG System TIG and TIC pictures](../s/slg-system-tig.md) and [SLG System TIM picture](../s/slg-system-tim.md): scrambled pictures of the same engine
- [PNG](../p/png.md), [DirectDraw Surface](../d/directdraw-surface.md) and [JPEG](../j/jpeg.md): what is inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `ALB1.21`, 0 |
| 0x08 | 4 | length after unpacking |
| 0x0C | 4 | not known |
| 0x10 | | blocks, up to the end of the file |

A block:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `PH` |
| 2 | 2 | length of the table |
| 4 | 2 | length of the packed data |
| 6 | 1 | 0 = the table is plain; else packed |
| 7 | 1 | mark used in a packed table |
| 8 | | table, then packed data |

This is byte pair encoding. The table has a pair of bytes for each of the 256 byte values. A plain table is just the 256 pairs. In a packed table, each entry is a pair, but if the first byte is the mark, the next byte is a number n, and the next n values stand for themselves.

To unpack, take a byte. If the first byte of its pair is the value itself, write the value. If not, treat the first byte of the pair in the same way, then the second, and so on down. Each block has its own table, and no pair goes over from one block to the next.

## Open questions and notes

- asmodean's page is dated 17 August 2007 and names Gesen 18 (げーせん18) and unicorn-a as makers of games with this engine.

## Sources

- [GARbro, `ImageALB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Slg/ImageALB.cs)
- [SLGSystemDataTool, `SLG_Images.py`](https://github.com/TesterTesterov/SLGSystemDataTool/blob/57a0bc753eca2e599bc22b40b745779388b681c7/SLG_Images.py)
- [asmodean's page on alb2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/alb2png.html)
- [unicorn-a: update of 詩篇Ⅱ](http://web.archive.org/web/20201110110729/http://www.unicorn-a.com/download/gesen18/shihen2.html)
