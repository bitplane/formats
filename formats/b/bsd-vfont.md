---
id: bsd-vfont
name: "BSD vfont"
also_known_as: ["vfont", "Berkeley font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Unix", "BSD", "SunOS"]
developers: ["University of California, Berkeley"]
first_released: "<=1979"
date_basis: "sourced limit: the date in an older manual page"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# BSD vfont

The bitmap font of Berkeley Unix, used for printers and plotters and later for screens. It has up to 256 characters of different widths. The name of a file usually ends in the size in points, for example `.12`.

## How to recognise it

The first two bytes are `1E 01` or `01 1E`. The number is octal 436, and the order depends on the computer that made the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |
| [PSF Tools](https://www.seasip.info/Unix/PSF/) | changes it from and to other fonts (not checked) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [2.10BSD manual: vfont(5)](https://web.archive.org/web/20210303052254/https://remilia.otherone.xyz/man/2.10BSD/5/vfont)
- monobit, [`vfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/vfont.py)

## Samples

None recorded yet.

## Original software

- [4.3BSD](https://www.tuhs.org/Archive/Distributions/UCB/4BSD/4.3BSD/) (University of California, Berkeley, 1986): the whole system, with the font editor `fed` in the source, folder `old/fed`
- [2.10BSD](https://archive.org/details/2.10bsd.tar)

The lists of 4.3BSD show no font files.

## Related formats

- [PolyPrint font](../p/polyprint-font.md): John Elliott put its fonts into this format

## Technical specification

All numbers of 2 bytes are in the order that the first two bytes show.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | octal 436 (hexadecimal 011E) |
| 2 | 2 | size of all pictures in bytes |
| 4 | 2 | largest width |
| 6 | 2 | largest height |
| 8 | 2 | not used |
| 10 | 2,560 | 256 records of 10 bytes |
| 2,570 | | the pictures |

**Record**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place of the picture, counted from offset 2,570 |
| 2 | 2 | size of the picture in bytes; 0 means there is no character |
| 4 | 1 | rows above the baseline |
| 5 | 1 | rows below it |
| 6 | 1 | pixels to the left of the origin |
| 7 | 1 | pixels to the right of it |
| 8 | 2 | distance to the next character |

The four numbers of one byte have a sign. A picture has rows above plus rows below, and pixels left plus pixels right in each row. A row is filled up to a whole byte, and the highest bit is the left pixel. The rows go from the top down.

The manual says that the programs of its time did not use the largest width and height, nor offset 8. As the places have 2 bytes, every picture must begin in the first 64 KB.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [the manual page in 3BSD](https://www.tuhs.org/cgi-bin/utree.pl?file=3BSD/usr/man/man5/vfont.5) is dated 26 February 1979
- [Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/Vfont)
- [2.10BSD manual: vfont(5)](https://web.archive.org/web/20210303052254/https://remilia.otherone.xyz/man/2.10BSD/5/vfont)
- [`vfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/vfont.py)
