---
id: ability-office-photopaint
name: "Ability Office PhotoPaint"
also_known_as: ["APX"]
kinds: ["raster"]
extensions: ["apx"]
mime_types: []
platforms: ["Windows"]
developers: ["Ability Plus Software"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Ability Office PhotoPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# Ability Office PhotoPaint

Ability Office PhotoPaint (APX) is the native format of the PhotoPaint program in the Ability Office suite, though this program also supports some other, more widely-used formats. It is apparently a different program from [Corel Photo-Paint](../c/corel-photo-paint-image.md), though they both seem to be intended as replacements for [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop), and support the [PSD](../p/psd.md) format among others.

This page covers the current files, which begin `SD3S`. The older kind has its own page, [Ability Photopaint APX](../a/ability-photopaint-apx.md).

## How to recognise it

Files (at least ones in the current version as of early 2014) begin with the hex bytes `53 44 33 53`, which spell `SD3S` in ASCII. They also have `4D 58 52 42` (spelling `MXRB`) at position 20 hex (32 decimal).

Ability PhotoPaint versions 2000-2002 headers have the ascii `MXPaint-NickAvrionov`

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Older files | 2000 to 2002 | Begin with `MXPaint-NickAvrionov`; see [Ability Photopaint APX](../a/ability-photopaint-apx.md) | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint) |
| Current files | by 2014 | Begin with `SD3S`. When the change came was not found | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint) |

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

- [Ability Office 4 Professional](https://archive.org/details/ability-office-4-professional) (2006), a disc image
- [Ability Office Home 5.0](https://archive.org/details/ability-office-home-5.0) (2008)
- Changed copy: [Ability Office 4.15](https://archive.org/details/abilityoffice4) (2004), made portable by somebody else

None of them was opened for this page.

## Related formats

- [Ability Database](https://fileformats.archiveteam.org/wiki/Ability_Database)
- [Ability Spreadsheet](https://fileformats.archiveteam.org/wiki/Ability_Spreadsheet)
- [Ability Write](https://fileformats.archiveteam.org/wiki/Ability_Write)
- [Ability Photopaint APX](../a/ability-photopaint-apx.md): the older format with the same name and extension

## Technical specification

Not written yet.

## Open questions and notes

- The ArchiveTeam wiki gives 1994. Wikipedia says the suite was first released in 1995 and gained its image editor in 2000.
- The wiki says the size of a one-colour test file suggests the picture is compressed. No description of the layout was found.
- TrID's definition, made from 2 files, also looks for the text `MXLS`.

## Sources

- Date: [Wikipedia: Ability Office](https://en.wikipedia.org/wiki/Ability_Office) (an image editing module was added in 2000)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint), CC0
- <https://reaconverter.com/convert/apx.html>
- <https://archive.org/details/abilityoffice4>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Ability Office PhotoPaint bitmap`
