---
id: corel-designer
name: "Corel Designer"
also_known_as: []
kinds: ["vector"]
extensions: ["des"]
mime_types: ["application/x-vnd.corel.designer.document+zip", "application/x-vnd.corel.zcf.designer.document+zip"]
platforms: []
developers: []
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "Corel Designer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Corel Designer

Corel Designer is a engineering and graphic design application which belongs to the Corel Draw Technical Suite. Originally [Micrografx Draw](../m/micrografx-draw.md), Corel purchased in 2001.

## How to recognise it

Corel Designer 9 was Micrografx last release, Designer 10-12 was based on the [RIFF](https://fileformats.archiveteam.org/wiki/RIFF) format, while X4-onward is based on [ZIP](https://fileformats.archiveteam.org/wiki/ZIP)/[XML](https://fileformats.archiveteam.org/wiki/XML) format with X4-X6 wrapped around a `[.CDR](../c/coreldraw.md)`. This begins with the characteristic local ZIP file header signature `PK`. The first archive member is an uncompressed file named `mimetype`. This 8-byte string is therefore also found at offset 30. The content of this file specifies the mime type of the corresponding Corel Designer graphic. From version 17 this type is `application/x-vnd.corel.zcf.designer.document+zip`. For older ZIP based versions this type is `application/x-vnd.corel.designer.document+zip`. Therefore we find this 49 or 45 byte long string at offset 38 in the ZIP archive. Starting with version 16, the RIFF based part is stored in a file named `root.dat`. For older ZIP based versions the corresponding file is called `riffData.cdr`. These files are stored in a folder called `content` in the archive. [PRONOM](https://fileformats.archiveteam.org/wiki/PRONOM) binary signatures needed.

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

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

### More links

- [Corel_Designer](https://en.wikipedia.org/wiki/Corel_Designer)
- [Looking for Micrografx?](https://www.coreldraw.com/en/pages/old-brands/micrografx/)
- [Corel Designer is now part of CorelDRAW Technical Suite](https://www.coreldraw.com/en/pages/old-brands/corel-designer/)
- [Corel DESIGNER (DES, DSF, DS4, or DRW) Notes](https://product.corel.com/help/CorelDRAW/Documentation-Windows/index.html?app=CorelDRAW&lang=en#/l3TOC524)

## Samples

None recorded yet.

## Original software

- Corel DESIGNER; Windows; full program, sold
- Where: Micrografx Designer 9 (2001) on archive.org; the first Corel version was not found
- Best starting point available: a program that writes it
- Remark: current help pages show it is still made

## Related formats

- Compression: CorelDRAW CDR (versions 10 to 12 are RIFF, X4 onward ZIP)

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #911 (Corel Designer, CorelChart, Corel R.A.V.E., CorelMOSAIC)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Corel_Designer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Designer), CC0
- <https://archive.org/details/designer9>
- <https://product.corel.com/help/Designer/540235012/Main/EN/Documentation/Corel-DESIGNER-Wavelet-Compressed-Bitmap-WI.html>
