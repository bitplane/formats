---
id: pc-98-full-colour-rgb
name: "PC-98 full-colour RGB (PHOTOPAQ-98, GV-98)"
also_known_as: ["RGB"]
kinds: ["raster"]
extensions: ["rgb"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Canopus", "I-O Data"]
first_released: "<=1995"
date_basis: "sourced limit: FGHI at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering", "original software"]
---

# PC-98 full-colour RGB (PHOTOPAQ-98, GV-98)

Full-colour pictures saved by the software of two add-on boards for the PC-98, NEC's Japanese computer: the PHOTOPAQ-98 by Canopus and the GV-98 by I-O Data. Both boards gave the computer a memory for pictures with many colours.

## How to recognise it

Only the ending `.rgb` is known. Many other formats use it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FGHI](https://www.vector.co.jp/soft/dos/art/se019809.html) by Akira Iritani (PC-98, closed) | reads and converts them |
| [PICsv](https://www.vector.co.jp/soft/dos/art/se016848.html) by Masafumi Kitamura (DOS, closed) | reads a plain, unpacked `.rgb` and writes PIC. That it is the same kind is likely, but not said |

## Documentation

No description was found.

- [FGHI at Vector](https://www.vector.co.jp/soft/dos/art/se019809.html), in Japanese
- [PICsv at Vector](https://www.vector.co.jp/soft/dos/art/se016848.html), in Japanese
- [Talk about the boards of Canopus, July 2000](https://weblabo.griffonworks.net/dorlog/2nddorcom/pc-98/14938.html), in Japanese. A writer who owned a PHOTOPAQ-98 tells of three disks with drivers, programs and pictures

## Samples

None recorded yet.

## Original software

No copy of the disks was found, by the names of the boards, at the Internet Archive or on the web.

## Related formats

- [Q0](../q/q0.md): another full-colour format of the PC-98

## Technical specification

Full colour, by the page of FGHI. The order of the colours and the size of the picture are not given there.

## Open questions and notes

- The PHOTOPAQ-98 was on sale by May 1993, says a price list in [micomBASIC](https://archive.org/details/micomBASIC-1993-05). Whether its software wrote these files then isn't known.
- Whether the two boards write the same file. FGHI's page puts them together under one ending

## Sources

- Date: [FGHI 2.0 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se019809.html), whose file `fghi200.lzh` is of 20 April 1995
- [FGHI at Vector](https://www.vector.co.jp/soft/dos/art/se019809.html)
- [PICsv at Vector](https://www.vector.co.jp/soft/dos/art/se016848.html)
- [Talk about the boards of Canopus, July 2000](https://weblabo.griffonworks.net/dorlog/2nddorcom/pc-98/14938.html)
