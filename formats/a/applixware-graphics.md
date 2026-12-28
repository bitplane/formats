---
id: applixware-graphics
name: "Applixware Graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["ag"]
mime_types: []
platforms: ["Unix", "Linux"]
developers: ["Applix"]
first_released: "~1993"
date_basis: "estimate: the year the programs got the name Applixware; sourced limit of <=1997 for the file"
registry_ids:
  just_solve: "Applixware Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Applixware Graphics

Applixware Graphics format, or Applixware Graphic, is a vector graphics format associated with the Applixware office software suite. Applixware is currently owned by a subsidiary named Vistasource.

It is distinct from [Applixware Bitmap](../a/applixware-bitmap.md) format.

## How to recognise it

The file begins with the text `*BEGIN GRAPHICS `. The extension is `.ag`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 4.3, 4.4 and 5.0 | not found | The same text format; earlier versions were not found described | [Applix's description](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html) |

The programs were first called Aster*x. Applix gave them the name Applixware in 1993.

## What opens it

No open reader for the full picture was found.

## Documentation

- [Applixware Graphics file format](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html), archived copy of the full description; the original page is gone

### More links

- [Applixware Graphics ELF Reference](http://www.vistasource.com/doc/elf/gr_elf_hel.pdf) - Confirms the format's existence
- [Applixware](https://en.wikipedia.org/wiki/Applixware)
- [Vistasource website](http://www.vistasource.com/)

## Samples

From the disc of Applixware Office for FreeBSD, which has more than 2,000 of these files:

- [`axdata/eng/tutor/grafix.ag`](https://archive.org/download/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999.iso/axdata%2Feng%2Ftutor%2Fgrafix.ag) (294 bytes)
- [`axart/banners/banner29.ag`](https://archive.org/download/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999.iso/axart%2Fbanners%2Fbanner29.ag) (300 bytes)
- [`axart/arrows/arow012u.ag`](https://archive.org/download/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999.iso/axart%2Farrows%2Farow012u.ag) (328 bytes)
- [`axart/stars/star030.ag`](https://archive.org/download/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999.iso/axart%2Fstars%2Fstar030.ag) (341 bytes)
- [`axart/games/chips_01.ag`](https://archive.org/download/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999.iso/axart%2Fgames%2Fchips_01.ag) (493,843 bytes)

From the PRONOM research collection of glepore70:

- [`1_symb11.ag`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/ag/1_symb11.ag) (3,695 bytes)
- [`1_symb10.ag`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/ag/1_symb10.ag) (5,083 bytes)
- [`2manluge.ag`](https://github.com/glepore70/pronom-research/raw/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/a/ag/2manluge.ag) (7,575 bytes)

## Original software

- ApplixWare 4.3.7 (1997); Linux; full program
- ApplixWare For Red Hat Linux 4.3.7 on archive.org
- [Applixware Office for FreeBSD](https://archive.org/details/Applixware_Office_for_FreeBSD_Walnut_Creek_November_1999) (November 1999) and [Applixware Office 5.0 for Linux](https://archive.org/details/applixware-office-5.0-linux-x-86) (2000), disc images at the Internet Archive

## Related formats

- [Applixware Bitmap](../a/applixware-bitmap.md): pixel pictures from the same programs

## Technical specification

From Applix's own description. The file is ASCII text with lines of up to 255 characters. It is made of words of a few kinds: keywords, which ignore upper and lower case; numbers; strings in double quotes, with a backslash as escape; comments after `#`; words with `*` in front that mark the parts of the file; and pictures. The drawing is a list of objects with their settings.

Pictures inside a drawing are described on the [Applixware Bitmap](../a/applixware-bitmap.md) page.

## Open questions and notes

- a published layout exists, so this is a reader to write and not a puzzle

## Sources

- Date: <https://archive.org/details/applixware-rh-437>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Applixware_Graphics), CC0
- <https://archive.org/details/applixware-rh-437>
- [Applixware Graphics file format](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html), archived copy
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Applixware Graphic`
- [Unigram/X, newsletters 417 to 467, 1993: the new name](https://archive.org/details/UnigramX1993417-467)
- [HP Professional, May 1994: Applixware](https://archive.org/details/HP-Professional_Vol._08_No._05_May_1994)
