---
id: slg-system-tim
name: "SLG System TIM picture"
also_known_as: ["TIM Data"]
kinds: ["raster"]
extensions: ["tim"]
mime_types: []
platforms: ["Windows"]
developers: ["Gesen 18"]
first_released: ""
date_basis: "no source"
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

# SLG System TIM picture

A scrambled 24-bit picture of SLG System, a Japanese game engine. It has nothing to do with the [TIM pictures of the PlayStation](../t/tim-playstation-graphics.md).

## How to recognise it

Nothing is readable at the start. After the second 512 bytes are unscrambled, `TIM Data Ver 1.00` and a zero byte are at 0x2DE.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [SLGSystemDataTool](https://github.com/TesterTesterov/SLGSystemDataTool) | changes it to a normal picture and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTIM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Slg/ImageTIM.cs)
- [SLGSystemDataTool, `SLG_Images.py`](https://github.com/TesterTesterov/SLGSystemDataTool/blob/57a0bc753eca2e599bc22b40b745779388b681c7/SLG_Images.py): reading and writing

## Samples

None recorded yet.

## Original software

The files belong to games for Windows by Ge-sen18 (げーせん18) and unicorn-a. No full game was found at archive.org. The makers' own updates are kept in the web archive; what is in them was not looked at.

- 戦極姫 (Sengoku Hime, 2008), update 1.04: [page](http://web.archive.org/web/20150107045750/http://www.unicorn-a.com/download/gesen18/sengoku.html), [file](http://web.archive.org/web/20201110122027/http://www.unicorn-a.com/download/gesen18/data/sengokuv104.exe)
- 三極姫 (Sangoku Hime, 2010), update 1.02a: [page](http://web.archive.org/web/20201110113030/http://www.unicorn-a.com/download/gesen18/sangokus.html), [file](http://web.archive.org/web/20201110113328/http://www.unicorn-a.com/download/gesen18/data/sangokuhimev102as.exe)

Which games have TIM pictures isn't known.

## Related formats

- [SLG System TIG and TIC pictures](../s/slg-system-tig.md) and [SLG System ALB picture](../s/slg-system-alb.md): other pictures of the engine
- [TIM (PlayStation graphics)](../t/tim-playstation-graphics.md): another format with the same ending

## Technical specification

Numbers have the low byte first. The header has 1,024 bytes, and the pixels follow.

The bytes at 18, 42, 98 and 118 of the header, lowest first, are the start state of a generator. Each step makes state = state x 0x343FD + 0x269EC3 (lower 32 bits) and gives bits 16 to 23 as a key byte. Take one key byte away from each of the bytes 512 to 1,023. Then the header can be read:

| Offset | Size | Meaning |
|---|---|---|
| 0x248 | 4 | width |
| 0x29C | 4 | height |
| 0x2BA | 4 | bytes per row |
| 0x2DE | 18 | `TIM Data Ver 1.00`, 0 |

The generator goes on from there and makes a table of 4,096 more key bytes. Take them away from the pixel data, starting again with the first after every 4,096 bytes.

The pixels are blue, green, red, one byte each, with the bottom row first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageTIM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Slg/ImageTIM.cs)
- [SLGSystemDataTool, `SLG_Images.py`](https://github.com/TesterTesterov/SLGSystemDataTool/blob/57a0bc753eca2e599bc22b40b745779388b681c7/SLG_Images.py)
- [unicorn-a: update of 戦極姫](http://web.archive.org/web/20150107045750/http://www.unicorn-a.com/download/gesen18/sengoku.html)
