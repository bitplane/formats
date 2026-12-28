---
id: newtek-digipaint-data
name: "NewTek DigiPaint data"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ntpd"]
mime_types: []
platforms: ["Amiga"]
developers: ["NewTek"]
first_released: "1987"
date_basis: "sourced: the date of the file dp.ntpd on the disk of Digi-Paint 1.0, 13 July 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["newTekDigiPaintData"]
opened_by: "original software"
status: researched
needs: ["versions", "documentation", "specification", "reverse engineering"]
---

# NewTek DigiPaint data

A data file from DigiPaint, a paint program for the Amiga by NewTek. What it holds is not known. The program's pictures are not in this format: a review of 1987 says that it saves ordinary [IFF](../i/ilbm.md) pictures.

## How to recognise it

Begins with `NTPD` (TrID, from 2 files).

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| Digi-Paint (Amiga, closed) | the program itself. Which version made or used these files is not known |

No open reader was found.

## Documentation

No description was found.

- [COMPUTE!, November 1987](https://www.atarimagazines.com/compute/issue90/Reviews_Digi-Paint_For_Amiga.php): review of the first Digi-Paint
- [Antic's Amiga Plus, February/March 1990](https://archive.org/details/Antics_AMIGA_Plus_Volume_1_Number_6_1990-02_Antic_Publishing_US): review of Digi-Paint 3

## Samples

- In the disc image of [NewTek Digit Paint Releases](https://archive.org/details/digitpaint), Digi-Paint 1.0: [`dp.ntpd`](https://archive.org/download/digitpaint/DigitPaint.iso/DigiPaint1.0%28NTSC%29/dp.ntpd) (35,086 bytes), dated 13 July 1987. It is found by the ending

## Original software

- [NewTek Digit Paint Releases](https://archive.org/details/digitpaint) at the Internet Archive: Digi-Paint 1.0, and 3.0 for NTSC and for PAL
- [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive has disks of Digi-Paint (1987) and 3.0 (1989), and DeluxeHelp for Digi-Paint (1988)

## Related formats

- [ILBM](../i/ilbm.md): the pictures the program saves
- [Digi Paint](../d/digi-paint.md): from another program with the same name, for Atari 8-bit computers

## Technical specification

Not known.

## Open questions and notes

None recorded yet.

## Sources

- Date: the file `dp.ntpd` in [NewTek Digit Paint Releases](https://archive.org/details/digitpaint)
- [Review in COMPUTE!, November 1987](https://www.atarimagazines.com/compute/issue90/Reviews_Digi-Paint_For_Amiga.php)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (NewTek DigiPaint data)
- [dexvert's list of formats it cannot open](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
