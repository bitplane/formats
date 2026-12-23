---
id: cd5
name: "CD5"
also_known_as: ["Chasys Draw Image"]
kinds: ["raster"]
extensions: ["cd5"]
mime_types: []
platforms: ["Windows"]
developers: ["John Paul Chacha"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "CD5"
  pronom: ["fmt/665"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# CD5

The working format of Chasys Draw IES, now called Chasys Photo, a picture editor for Windows by John Paul Chacha. It keeps layers, animations and transparency.

## How to recognise it

The file starts `5F 43 44 35`, the text `_CD5`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | 2001 | The first in use; packing without loss and transparency | [Chasys Photo help](https://www.jpchacha.com/chasysphoto/help.php?file=files_cd5.htm) |
| 2 | not found | Better packing, encryption, extra text data | [Wikipedia](https://en.wikipedia.org/wiki/Chasys_Draw_IES) |
| 4 | not found | Made of marked parts, with many layers; revisions add variable bit depth (4), another way to store colour (6) and small previews (8) | as above |
| 4.10 | <=2026 | The current one | [Chasys Photo help](https://www.jpchacha.com/chasysphoto/help.php?file=files_cd5.htm) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Chasys Draw IES (free, closed, Windows) | original program |

## Documentation

- [Chasys Photo help: the CD5 format](https://www.jpchacha.com/chasysphoto/help.php?file=files_cd5.htm); tells what it can hold, not how it is built
### More links
- [Wikipedia: Chasys Draw IES](https://en.wikipedia.org/wiki/Chasys_Draw_IES)
- [PRONOM: fmt/665](https://pronom.nationalarchives.gov.uk/fmt/665)

## Samples

- in the program's download

## Original software

- [Chasys Photo](https://www.jpchacha.com/chasysphoto/), formerly Chasys Draw IES: free, closed, for Windows; writes the format. Samples come with the program.

## Related formats

- [PSD](../p/psd.md), [XCF](../x/xcf.md) and [OpenRaster](../o/openraster.md): layered formats that the program can export

## Technical specification

Not written yet.

## Open questions and notes

- The packing is the author's own, named ACSC. No description of it was found.
- The help calls version 1 the fifth design; the four before it were never published.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CD5>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CD5), CC0
