---
id: puntotek-pattern
name: "Puntotek pattern (PTK)"
also_known_as: ["PTK"]
kinds: ["vector"]
extensions: ["ptk"]
mime_types: []
platforms: ["Windows"]
developers: ["Mediatek Sistemas"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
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

None recorded yet.

## Original software

- [Puntotek: home page](https://web.archive.org/web/20101219191049/http://puntotek.com/), at the Wayback Machine. It offered a demo; whether that was kept wasn't checked

## Related formats

- [PCStitch pattern](../p/pcstitch-pattern.md): another program's cross stitch pattern

## Technical specification

No description of the layout was found.

## Open questions and notes

- Whether the password also hides the chart in the file isn't known. The manual only speaks of what the program allows.
- `.ptk` is also a music module of the program Pro Trekkr.

## Sources

- Date: not found. The manual is © 2005, which is a limit
- [Puntotek 2.6: manual](https://web.archive.org/web/20101219224610/http://puntotek.com/manual.pdf)
- [Puntotek: home page](https://web.archive.org/web/20101219191049/http://puntotek.com/), 2010
- [TrID: definition for `.ptk`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28ptk%29%20Puntotek%20Embroidery%20Design.yaml)
