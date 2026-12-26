---
id: x68000-user-fonts
name: "Sharp X68000 user fonts (Hibiya, Dennou, TC/IOCS)"
also_known_as: ["日比谷計画", "電脳フォント", "IOCS font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Sharp X68000"]
developers: []
first_released: "<=1991"
date_basis: "sourced limit: HIB2CHF at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "extension", "samples", "reverse engineering"]
---

# Sharp X68000 user fonts (Hibiya, Dennou, TC/IOCS)

Bitmap fonts that a user of the Sharp X68000, a Japanese home computer, could load in place of the ones built in. Many were made and given away. Three families have converters of their own, so their files seem to differ.

## How to recognise it

No endings and no marks are known.

## Versions and variants

| Family | What is known |
|---|---|
| Hibiya (日比谷計画) | a set of fonts by タイプ・ラボ |
| Dennou (電脳フォント) | 16 dots high. One of them was sold by 平木敬太郎 |
| TC/IOCS | for the machine's own routines (IOCS) and for the program Turbo Console |

## What opens it

| Program | What it does |
|---|---|
| [HIB2V, DEN2V and TC2V](https://www.vector.co.jp/soft/dos/writing/se009279.html) by 本田 浩康 (DOS, closed) | turn each family into FONTX2 |
| [HIB2CHF](https://www.vector.co.jp/soft/dos/writing/se002821.html) by the same author (closed) | turns Hibiya fonts into a change file for FONTX |
| [ふぉんと昆布](https://www.vector.co.jp/soft/dos/writing/se018864.html) by Natrium (DOS, closed) | turns the fonts of Turbo Console into FONTX2 and back |

## Documentation

No description was found.

- [HIB2V, DEN2V and TC2V at Vector](https://www.vector.co.jp/soft/dos/writing/se009279.html), in Japanese
- [HIB2CHF at Vector](https://www.vector.co.jp/soft/dos/writing/se002821.html), in Japanese
- [ふぉんと昆布 at Vector](https://www.vector.co.jp/soft/dos/writing/se018864.html), in Japanese

## Samples

- [Dennou font "round gothic"](https://archive.org/details/TAKERUX68000IOCSFONTMARUGO) (1993) and [200 fonts for the IOCS](https://archive.org/details/TAKERUIOCS200) (1991) at the Internet Archive. Each is a ZIP file with a disk image in it, which was not opened for this page

## Original software

- The two items above are the original disks. They were sold through the machine TAKERU

## Related formats

- [FONTX2](../f/fontx2-font.md): what the converters make of them

## Technical specification

Nothing is known about the layouts.

## Open questions and notes

None recorded yet.

## Sources

- Date: [HIB2CHF at Vector](https://www.vector.co.jp/soft/dl/dos/writing/se002821.html), whose file `hib2ch01.lzh` is of 19 November 1991
- [HIB2V, DEN2V and TC2V at Vector](https://www.vector.co.jp/soft/dos/writing/se009279.html)
- [HIB2CHF at Vector](https://www.vector.co.jp/soft/dos/writing/se002821.html)
- [ふぉんと昆布 at Vector](https://www.vector.co.jp/soft/dos/writing/se018864.html)
