---
id: ability-office-photopaint
name: "Ability Office PhotoPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["apx"]
mime_types: []
platforms: []
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Ability Office PhotoPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Ability Office PhotoPaint

Ability Office PhotoPaint (APX) is the native format of the PhotoPaint program in the Ability Office suite, though this program also supports some other, more widely-used formats. It is apparently a different program from [Corel Photo-Paint](../c/corel-photo-paint-image.md), though they both seem to be intended as replacements for [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop), and support the [PSD](../p/psd.md) format among others.

The format stores 24 bits per pixel (uncompressed?), so its files are bulky but include a large amount of information in a loss-free manner. It does not appear to be widely supported or documented, so your best bet when encountering such a file would be to obtain Ability Office (a 30-day trial version is downloadable) in order to load the file and save it out in a better-supported format.

## How to recognise it

Files (at least ones in the current version as of early 2014) begin with the hex bytes `53 44 33 53`, which spell `SD3S` in ASCII. They also have `4D 58 52 42` (spelling `MXRB`) at position 20 hex (32 decimal).

Ability PhotoPaint versions 2000-2002 headers have the ascii `MXPaint-NickAvrionov`

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| reaConverter (commercial) | named in its format list, depth unknown: advertises APX to JPG, PNG, PDF and TIFF; depth not stated |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article on Ability Office](https://en.wikipedia.org/wiki/Ability_Office)
- [Ability Software site](http://www.ability.com/)

## Samples

- [test.apx](https://www.dan.info/sampledata/test.apx) - Simple test file (100 x 100 image, all pixels RGB hex 47EF61, so it seems it is compressed)
- [sample.apx](https://www.dan.info/sampledata/sample.apx) - Full-size image of a photo

## Original software

- Where: Ability Office 4.15 on archive.org

## Related formats

- [Ability Database](https://fileformats.archiveteam.org/wiki/Ability_Database)
- [Ability Spreadsheet](https://fileformats.archiveteam.org/wiki/Ability_Spreadsheet)
- [Ability Write](https://fileformats.archiveteam.org/wiki/Ability_Write)
- Ability Photopaint APX

## Technical specification

Not written yet.

## Open questions and notes

- the wiki's current files begin "SD3S"
- PNGCrushCS's Apx reader wants a 21-byte MXPaint signature, so it covers only the older files in the row "Ability Photopaint APX"

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint), CC0
- <https://reaconverter.com/convert/apx.html>
- <https://archive.org/details/abilityoffice4>
