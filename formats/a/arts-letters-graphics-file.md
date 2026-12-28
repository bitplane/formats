---
id: arts-letters-graphics-file
name: "Arts & Letters graphics file"
also_known_as: ["GED"]
kinds: ["vector"]
extensions: ["ged"]
mime_types: []
platforms: ["Windows"]
developers: ["Computer Support Corporation"]
first_released: "<=1992"
date_basis: "sourced limit: the file date of a sample"
registry_ids:
  just_solve: "Arts & Letters graphics file"
  pronom: ["fmt/1458"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Arts & Letters graphics file

Drawings from Arts & Letters, a family of drawing programs for Windows by Computer Support Corporation. It includes Arts & Letters Editor, Draw and Express.

## How to recognise it

There are two kinds. One starts with the text `Arts & Letters`, the other with `A&L-` and, further on, `Arts & Letters`. The name of the program and its version follow. The extension is `.ged`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Old kind | not found | Starts `Arts & Letters E` in the 55 files TrID used | [TrID](https://mark0.net/soft-trid-e.html) |
| Later kind | not found | Starts `A&L-` and a zero byte | [TrID](https://mark0.net/soft-trid-e.html) |

PRONOM lists both as [fmt/1458](https://pronom.nationalarchives.gov.uk/fmt/1458).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Arts & Letters Editor, Draw and Express (Windows, closed) | the original program |

## Documentation

- [Arts & Letters DRAW user's guide](https://web.archive.org/web/20100917165021/http://arts-letters.com/draw/dl/ug_draw.pdf), archived copy: use of the program only

## Samples

- [Arts & Letters Express 6.0](https://archive.org/details/express_202609): 18 `.ged` files in `EXPRESS/BANNERS`, such as [ANNIVERS.GED](https://archive.org/download/express_202609/Arts%20Letters%20Express%206.0%2FEXPRESS.ISO/EXPRESS%2FBANNERS%2FANNIVERS.GED) (17,806 bytes, 1995)
- [Warbirds](https://archive.org/details/arts-letters-warbirds-draw-series-cd-rom) and [Space Age](https://archive.org/details/spaceage_202411): an older `BANNER.GED` (6,312 bytes, 24 November 1992) in `DRAW/BANNERS`

## Original software

- [Arts & Letters Express 6.0](https://archive.org/details/express_202609)
- [Arts & Letters Express](https://archive.org/details/arts-and-letters-express), another copy
- [Warbirds](https://archive.org/details/arts-letters-warbirds-draw-series-cd-rom) (1994) and [Space Age](https://archive.org/details/spaceage_202411) (1996), of the Draw series
- [Picture Wizard](https://archive.org/details/arts-letters-picture-wizard-1992) (1992), [Picture Perfect](https://archive.org/details/ArtsLettersPicturePerfect) (1996) and [Jurassic Art](https://archive.org/details/jurassic-art) (1998)

All are for Windows. None of them was opened for this page.

## Related formats

- [Arts & Letters clip art library](../a/arts-letters-clip-art-library.md): collections of drawings for the same program

## Technical specification

What the ArchiveTeam wiki says:

### File Information

GED graphics files are proprietary binary files. The file header begins with either `A&L- Arts & Letters` or `Arts & Letters` in ascii. Followed by software used and version.

### Software & Samples

- [Sample GED File](https://archive.org/download/jurassic-art/Arts%20and%20Letters%20-%20Jurassic%20Art%20%281998%29%28Computer%20Support%20Corporation%29.iso/DRAW%2FBANNER%2FBANNER.GED)

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 902](https://github.com/Hawkynt/PNGCrushCS/issues/902)

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Arts_%26_Letters_graphics_file), CC0
- <https://archive.org/details/arts-and-letters-express>
- [Arts & Letters DRAW user's guide](https://web.archive.org/web/20100917165021/http://arts-letters.com/draw/dl/ug_draw.pdf), archived copy
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Arts and Letters Graphics file`, `Arts and Letters Graphics (old)`
- File lists of the discs of [Express 6.0](https://archive.org/details/express_202609), [Warbirds](https://archive.org/details/arts-letters-warbirds-draw-series-cd-rom) and [Space Age](https://archive.org/details/spaceage_202411)
