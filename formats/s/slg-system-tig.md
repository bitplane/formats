---
id: slg-system-tig
name: "SLG System TIG and TIC pictures"
also_known_as: ["TIG", "TIC"]
kinds: ["raster"]
extensions: ["tig", "tic"]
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

# SLG System TIG and TIC pictures

Scrambled PNG (`.tig`) and JPEG (`.tic`) files of SLG System, a Japanese game engine. The scrambling is the same for every file.

## How to recognise it

A TIG file starts with the bytes 8B C2 F3 7C, a TIC file with 01 4A A4 15. These are the scrambled first bytes of PNG and JPEG.

## Versions and variants

| Ending | Inside |
|---|---|
| `.tig` | PNG |
| `.tic` | JPEG |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |
| [SLGSystemDataTool](https://github.com/TesterTesterov/SLGSystemDataTool) | changes them to PNG and JPEG and back |
| [asmodean's tig2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/tig2png.html) | changes TIG to PNG; it came with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTIG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Slg/ImageTIG.cs)
- [SLGSystemDataTool, `SLG_Images.py`](https://github.com/TesterTesterov/SLGSystemDataTool/blob/57a0bc753eca2e599bc22b40b745779388b681c7/SLG_Images.py): reading and writing
- [asmodean's page on tig2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/tig2png.html): the date of the tool and the products it was made for

## Samples

None recorded yet.

## Original software

The files belong to games for Windows by Ge-sen18 (げーせん18) and unicorn-a. No full game was found at archive.org. The makers' own updates are kept in the web archive; what is in them was not looked at.

- 戦極姫 (Sengoku Hime, 2008), update 1.04: [page](http://web.archive.org/web/20150107045750/http://www.unicorn-a.com/download/gesen18/sengoku.html), [file](http://web.archive.org/web/20201110122027/http://www.unicorn-a.com/download/gesen18/data/sengokuv104.exe)
- 戦極姫2 (2010), update 1.03a: [page](http://web.archive.org/web/20201110122226/http://www.unicorn-a.com/download/gesen18/sengoku2.html), [file](http://web.archive.org/web/20201110122500/http://www.unicorn-a.com/download/gesen18/data/sengokuhime2v103a.exe)
- 三極姫 (Sangoku Hime, 2010), update 1.02a: [page](http://web.archive.org/web/20201110113030/http://www.unicorn-a.com/download/gesen18/sangokus.html), [file](http://web.archive.org/web/20201110113328/http://www.unicorn-a.com/download/gesen18/data/sangokuhimev102as.exe)

asmodean's page names these three games for TIG, and 釣☆カノジョ of 2007.

## Related formats

- [PNG](../p/png.md) and [JPEG](../j/jpeg.md): what is inside
- [SLG System TIM picture](../s/slg-system-tim.md): a third scrambled picture of the engine
- [SLG System ALB picture](../s/slg-system-alb.md): the packed pictures of the engine

## Technical specification

The whole file is scrambled, one byte after another, and there is no header of its own. A generator with a 32-bit state gives one byte per byte of the file:

1. The state starts as 0x7F7F7F7F.
2. For each byte: state = state x 0x343FD + 0x269EC3, lower 32 bits.
3. The key byte is bits 16 to 23 of the new state.
4. Plain byte = byte in the file - key byte, lower 8 bits.

## Open questions and notes

- asmodean's page is dated 30 July 2007.

## Sources

- [GARbro, `ImageTIG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Slg/ImageTIG.cs)
- [SLGSystemDataTool, `SLG_Images.py`](https://github.com/TesterTesterov/SLGSystemDataTool/blob/57a0bc753eca2e599bc22b40b745779388b681c7/SLG_Images.py)
- [asmodean's page on tig2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/tig2png.html)
- [unicorn-a: update of 戦極姫](http://web.archive.org/web/20150107045750/http://www.unicorn-a.com/download/gesen18/sengoku.html)
