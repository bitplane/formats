---
id: puntotek-pattern
name: "Puntotek pattern (PTK)"
also_known_as: ["PTK"]
kinds: ["vector"]
extensions: ["ptk"]
mime_types: []
platforms: ["Windows"]
developers: ["Mediatek Sistemas"]
first_released: "<=2003"
date_basis: "sourced limit: the date of the oldest samples"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Puntotek pattern (PTK)

The cross stitch pattern of Puntotek, a program for Windows in Spanish, by Mediatek Sistemas. It turns a picture into a chart of thread colours. A file also keeps a title, the author and comments, and can have a password. Others then need it to print the pattern, and only the licensed copy that made the file can change it.

## How to recognise it

| Offset | Bytes |
|---|---|
| 0 | `D0 07` and seven zero bytes |
| 13 | `01 00 01 00` |
| 20 | `00 01` |
| 24 | `00 FF FF FF 00 0A 00` |

This comes from TrID's definition, which is made by comparing files. It isn't the maker's rule.

## Versions and variants

The manual of version 2.6 says that it opens work of older versions, and changes the colours to its newer table. How the files differ isn't told.

## What opens it

| Program | What it does |
|---|---|
| [Puntotek](https://web.archive.org/web/20101219191049/http://puntotek.com/) (Windows) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Puntotek 2.6: manual](https://web.archive.org/web/20101219224610/http://puntotek.com/manual.pdf) (Spanish), at the Wayback Machine. It tells what a file keeps, and nothing of the layout

Two searches found no layout and no open reader.

## Samples

Users sent in charts, and the maker had them on his site. Some are in the web archive, without a licence. The first two of these are copies of February 2003:

- [dama1.ptk](http://web.archive.org/web/20030224035457/http://www.puntotek.com:80/trabajos/dama1.ptk) (90 kB) and [hada40.ptk](http://web.archive.org/web/20030228191727/http://www.puntotek.com:80/trabajos/hada40.ptk) (578 kB)
- [calcetin.ptk](http://web.archive.org/web/20031218050717/http://www.puntotek.com:80/trabajos/ptk/calcetin.ptk) (33 kB), [cara.ptk](http://web.archive.org/web/20030817033620/http://www.puntotek.com:80/trabajos/ptk/2/cara.ptk) (120 kB) and [cenefas_01.ptk](http://web.archive.org/web/20060227041613/http://puntotek.com:80/trabajos/ptk/cenefas_01.ptk) (44 kB, 2006)

## Original software

- [Puntotek: home page](https://web.archive.org/web/20101219191049/http://puntotek.com/), at the Wayback Machine. The maker's site is gone, and its name now belongs to somebody else
- Demos of [2.6](http://web.archive.org/web/20060222154751/http://puntotek.com:80/descargas/Puntotek26.exe) (13.4 MB, 2006), [2.7](http://web.archive.org/web/20131127051322/http://www.puntotek.com/descargas/Puntotek27.exe) (14.8 MB, 2013) and [2.8](http://web.archive.org/web/20150217165456/http://www.puntotek.com/descargas/Puntotek28.exe) (15.4 MB, 2015), in the web archive. The [download page](http://web.archive.org/web/20110202201101/http://www.puntotek.com:80/descargas) of 2011 says that the demo saves only charts of up to 50 × 50 points, and needs Windows 98, 2000, XP or later

None of them was run for this page.

## Related formats

- [PCStitch pattern](../p/pcstitch-pattern.md): another program's cross stitch pattern

## Technical specification

No description of the layout was found.

## Open questions and notes

- Whether the password also hides the chart in the file isn't known. The manual only speaks of what the program allows.
- `.ptk` is also a music module of the program Pro Trekkr.

## Sources

- Date: <http://web.archive.org/web/20030224035457/http://www.puntotek.com:80/trabajos/dama1.ptk> (a chart, in a copy of 24 February 2003, which is a limit)
- [Puntotek 2.6: manual](https://web.archive.org/web/20101219224610/http://puntotek.com/manual.pdf)
- [Puntotek: home page](https://web.archive.org/web/20101219191049/http://puntotek.com/), 2010
- [TrID: definition for `.ptk`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28ptk%29%20Puntotek%20Embroidery%20Design.yaml)
- [Puntotek: download page](http://web.archive.org/web/20110202201101/http://www.puntotek.com:80/descargas) (copy of 2 February 2011)
