---
id: applixware-bitmap
name: "Applixware Bitmap"
also_known_as: ["Applix Bitmap"]
kinds: ["raster"]
extensions: ["im"]
mime_types: []
platforms: ["Unix", "Linux"]
developers: ["Applix"]
first_released: "~1993"
date_basis: "estimate: the year the programs got the name Applixware; sourced limit of <=1997 for the file"
registry_ids:
  just_solve: "Applixware Bitmap"
  pronom: ["x-fmt/228"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "samples", "reverse engineering"]
---

# Applixware Bitmap

Applixware Bitmap, or Applix Bitmap, refers to the .im raster graphics format associated with the Applixware office software suite. Applixware is currently owned by a subsidiary named Vistasource.

It is distinct from [Applixware Graphics](../a/applixware-graphics.md) format.

## How to recognise it

The file begins with `*BEGIN RASTER VERSION=` or `*START RASTER VERSION=` and ends with `*END RASTER`, by PRONOM's signature. The extension is `.im`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Applixware Bitmap | not given | [x-fmt/228](https://pronom.nationalarchives.gov.uk/x-fmt/228) |

The programs were first called Aster*x. Applix gave them the name Applixware in 1993.

## What opens it

No open reader for the full picture was found.

## Documentation

- [Applixware file format, versions 4.3 to 5.0](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html), archived copy: describes the parts all Applixware files share, with the way pictures are stored in them

### More links

- [Applixware Graphics ELF Reference](http://www.vistasource.com/doc/elf/gr_elf_hel.pdf) - Confirms the format's existence
- [Applixware](https://en.wikipedia.org/wiki/Applixware)
- [Vistasource website](http://www.vistasource.com/)

## Samples

None recorded yet.

## Original software

- ApplixWare 4.3.7 (1997); Linux; full program
- Applixware Office for Linux and FreeBSD, several versions, on archive.org
- [Applixware Office for FreeBSD](https://archive.org/details/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999) (November 1999) and [Applixware Office 5.0 for Linux](https://archive.org/details/applixware-office-5.0-linux-x-86) (2000), disc images at the Internet Archive. Neither was opened for this page

## Related formats

- [Applixware Graphics](../a/applixware-graphics.md): drawings from the same programs, which can hold pictures in the same way

## Technical specification

From Applix's description of its drawing format, which defines pictures for all of its files. A picture is text. It has a width, height and depth: 1 bit per pixel, or 8 bits with a table of colours. Each row is a line of characters that ends with a full stop, and rows can be cut short, with zeros assumed for the rest. Bytes are written as pairs of hexadecimal digits, or six bits to a character using `0` to `o`. They may first be packed by run-length or LZW coding.

- `0` to `o` are the 64 characters from code 48 to 111. Of the 6 bits, the highest come first.
- Spaces and line ends inside the rows are skipped. The left pixel is in the highest bit, and the top row comes first.
- Run lengths: a byte N below 128 is followed by N + 1 plain bytes. A higher one is a negative number N, and the next byte is repeated 1 − N times.
- A row has an even number of bytes. How the LZW codes are written is not said.

The header of `.im` files themselves was not found described.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 901](https://github.com/Hawkynt/PNGCrushCS/issues/901)

## Sources

- Date: <https://archive.org/details/applixware-rh-437>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Applixware_Bitmap), CC0
- <https://archive.org/details/applixware-rh-437>
- [Applixware file format, versions 4.3 to 5.0](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html), archived copy
- [Unigram/X, newsletters 417 to 467, 1993: the new name](https://archive.org/details/UnigramX1993417-467)
- [HP Professional, May 1994: Applixware](https://archive.org/details/HP-Professional_Vol._08_No._05_May_1994)
