---
id: sony-picturegear-studio
name: "Sony PictureGear Studio"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["amu", "amd", "lmu", "lmd", "bxu", "bxt"]
mime_types: []
platforms: ["Windows"]
developers: ["Sony"]
first_released: "<=2002"
date_basis: "sourced limit: the dates of the files of version 1.0; 2002-10"
registry_ids:
  just_solve: "Sony PictureGear Studio"
  pronom: ["fmt/1333", "fmt/1334", "fmt/1335"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Sony PictureGear Studio

Project files of PictureGear Studio, a set of Sony programs for albums, prints and binders. It came with Vaio computers and some photo printers in the early 2000s.

## How to recognise it

From PRONOM:

| Kind | Start of the file |
|---|---|
| PhotoAlbum | `10 00 00 00 01 00 00 01` |
| PrintStudio | `4C 4D 55 44 00 00 01 00` (`LMUD`) |
| Binder, also templates | `38 00 00 00 54 47 42 4E` |

From TrID, 143 files: templates of PrintStudio (`.lmd`) start with `44 45 53 00` (`DES`).

## Versions and variants

| Program | Project | Template | PRONOM |
|---|---|---|---|
| PhotoAlbum | `.amu` | `.amd` | [fmt/1333](https://pronom.nationalarchives.gov.uk/fmt/1333) |
| PrintStudio | `.lmu` | `.lmd` | [fmt/1334](https://pronom.nationalarchives.gov.uk/fmt/1334) |
| Binder | `.bxu` | `.bxt` | [fmt/1335](https://pronom.nationalarchives.gov.uk/fmt/1335) |

## What opens it

| Program | What it does |
|---|---|
| PictureGear Studio (Windows, closed) | the original program |
| Konvertor (Windows, closed) | reads `.amu`, by [its own list](https://www.logipole.com/formats-g-en.htm); the other two kinds are not in it |

No open reader was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Sony PictureGear Studio version 1 [download](https://archive.org/details/SonyClie_PEG-NX70V_Installation)
- [Logipole Konvertor software](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

No description of the layouts was found. These manuals say how to use the programs.

- [PictureGear Studio 1.0](http://www.sonyclie.org/manuals/UX40-50/CLIE_application_manual/00_oth/pgs_00001.html), from the manual of a Clié handheld
- [Printing with PictureGear Studio 2.0](https://archive.org/details/generalmanual_000061760), in the manual of a Sony photo printer

### More links

- [PictureGear Studio website (archived)](https://web.archive.org/web/20040717231722/http://www.vaio.net/sonyvaio658.html)
- [PictureGear Studio Vaio 2004 Advertisement](https://books.google.com/books?id=v10XGkrWKY4C&lpg=PA43&ots=ESLbykP0KG&dq=sony%20vaio%20picturegear%20studio&pg=PA43#v=onepage&q=picturegear%20studio&f=false)

## Samples

On the second [installation CD of the Clié NX70V](https://archive.org/details/SonyClie_PEG-NX70V_Installation), the French and German one, `CLIE_CD2_PEGNX70V_FRGR_v1.0.iso`:

- [`02_0621_Geschäftswelt 3 blau.amd`](https://archive.org/download/SonyClie_PEG-NX70V_Installation/CLIE_CD2_PEGNX70V_FRGR_v1.0.iso/PC%2FDe%2FPictureGear%20Studio%2FAddOn%2FAlbumDesign%2F02_0621_Gesch%C3%A4ftswelt%203%20blau.amd) (1,065,325 bytes) and [`02_0602_Geschäftswelt 1 rot.amd`](https://archive.org/download/SonyClie_PEG-NX70V_Installation/CLIE_CD2_PEGNX70V_FRGR_v1.0.iso/PC%2FDe%2FPictureGear%20Studio%2FAddOn%2FAlbumDesign%2F02_0602_Gesch%C3%A4ftswelt%201%20rot.amd) (1,296,623 bytes), album designs, in `PC/De/PictureGear Studio/AddOn/AlbumDesign`
- [`Créer des albums avec PictureGear Studio.amu`](https://archive.org/download/SonyClie_PEG-NX70V_Installation/CLIE_CD2_PEGNX70V_FRGR_v1.0.iso/PC%2FFr%2FPictureGear%20Studio%2FAddOn%2FSamples%2FCr%C3%A9er%20des%20albums%20avec%20PictureGear%20Studio.amu) (6,575,000 bytes), a finished album, in `PC/Fr/PictureGear Studio/AddOn/Samples`

## Original software

- [PictureGear Studio 1.0.01, 2.0.00 and 2.0.04](https://archive.org/details/com.sony.picturegearstudio) (2002 to 2004), and an update of the templates
- [Installation CD of the Clié NX70V](https://archive.org/details/SonyClie_PEG-NX70V_Installation) → `PC/En/PictureGear Studio`: version 1.0
- [CD of the DPP-FP30 printer](https://archive.org/details/dpp-fp30) (2004), with version 2.0
- [PictureGear 4.0](https://archive.org/details/picture-gear-4.0) and [4.1](https://archive.org/details/picture-gear-4.1): an older and different program. Whether it knows these files is not known

## Related formats

- [PictureGear Pocket](../p/picturegear-pocket.md)

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1076](https://github.com/Hawkynt/PNGCrushCS/issues/1076)

## Sources

- Date: [PictureGear Studio Digital Archive](https://archive.org/details/com.sony.picturegearstudio), lists of the files
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [TrID definition: PrintStudio template](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lmd-ps.trid.xml)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sony_PictureGear_Studio), CC0
- <https://archive.org/details/picture-gear-4.1>
