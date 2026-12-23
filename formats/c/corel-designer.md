---
id: corel-designer
name: "Corel Designer"
also_known_as: ["DESIGNER", "DES"]
kinds: ["vector"]
extensions: ["des"]
mime_types: ["application/x-vnd.corel.designer.document+zip", "application/x-vnd.corel.zcf.designer.document+zip"]
platforms: ["Windows"]
developers: ["Corel"]
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "Corel Designer"
  pronom: ["x-fmt/151"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# Corel Designer

Technical drawings from Corel DESIGNER. The program was [Micrografx Designer](../m/micrografx-draw.md) until Corel bought its maker in 2001. The extension `.des` came with Corel's version 10 in 2003.

## How to recognise it

- Versions 10 to 12: the files start with `RIFF`, with `DES` and a letter for the version at 8
- Version X4 and later: a ZIP file whose first entry is named `mimetype`

## Versions and variants

From the ArchiveTeam wiki. The letters are at byte 8 of the RIFF file; from X4 on that file is inside a ZIP file.

| Format / Version | Ext. | RIFF type | PRONOM | Year |
|---|---|---|---|---|
| Designer 9.0 | .dsf | n/a | [x-fmt/151](https://pronom.nationalarchives.gov.uk/x-fmt/151) | 2002 |
| Designer 10.0 | .des | `DESA` |  | 2003 |
| Designer 10.5 | .des | `DESB` |  |  |
| Designer 12.0 | .des | `DESC` |  | 2006 |
| Designer X4 | .des | `DESE` |  | 2008 |
| Designer X5 | .des | `DESF` |  | 2010 |
| Designer 16 | .des | `DESG` |  | 2013 |
| Designer 17 | .des | `DESH` |  | 2014 |
| Designer 19 | .des | `DESI` |  | 2017 |
| Designer 20 | .des | `DESJ` |  | 2018 |
| Designer 21 | .des | `DESK` |  | 2019 |
| Designer 22 | .des | `DESL` |  | 2020 |
| Designer 23 | .des | `DESM` |  | 2021 |
| Designer 24 | .des | `DESN` |  | 2022 |

## What opens it

No open reader for the full picture was found.

## Documentation

- [Wikipedia: Corel Designer](https://en.wikipedia.org/wiki/Corel_Designer), with a table of versions

### More links

- [Corel_Designer](https://en.wikipedia.org/wiki/Corel_Designer)
- [Looking for Micrografx?](https://www.coreldraw.com/en/pages/old-brands/micrografx/)
- [Corel Designer is now part of CorelDRAW Technical Suite](https://www.coreldraw.com/en/pages/old-brands/corel-designer/)
- [Corel DESIGNER (DES, DSF, DS4, or DRW) Notes](https://product.corel.com/help/CorelDRAW/Documentation-Windows/index.html?app=CorelDRAW&lang=en#/l3TOC524)

## Samples

None recorded yet.

## Original software

- Corel DESIGNER for Windows, sold as part of a CorelDRAW package. No old copy was found
- [Micrografx Designer 9](https://archive.org/details/designer9) (2001), the last version before Corel's; it writes the older `.dsf` files

## Related formats

- [CorelDRAW](../c/coreldraw.md): built the same way; from version X4 on both are ZIP files
- [Micrografx Draw](../m/micrografx-draw.md): the older format of the same program

## Technical specification

Not written yet.

## Open questions and notes

- No PRONOM entry for the `.des` files was found. x-fmt/151 is the older `.dsf` kind by Micrografx.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Corel_Designer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Designer), CC0
- <https://archive.org/details/designer9>
- <https://product.corel.com/help/Designer/540235012/Main/EN/Documentation/Corel-DESIGNER-Wavelet-Compressed-Bitmap-WI.html>
- [Wikipedia: Corel Designer](https://en.wikipedia.org/wiki/Corel_Designer)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
