---
id: olympus-fluoview-image
name: "Olympus FluoView Image"
also_known_as: ["OIF", "OIB", "FV1000"]
kinds: ["scientific or geospatial"]
extensions: ["oib", "oif"]
mime_types: []
platforms: []
developers: ["Olympus"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Olympus FluoView Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Olympus FluoView Image

Pictures from Olympus's FluoView confocal microscopes, such as the FV1000. There are two ways to store the same thing: many files, or all of them in one.

## How to recognise it

| Extension | What it is |
|---|---|
| `.oif` | a text file with settings, and a folder with TIFF pictures and more settings |
| `.oib` | one file that holds all of these. It is a Microsoft compound file, with an entry `OibInfo.txt` |

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 2004 | The date is that of a specification that Bio-Formats' authors have | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/olympus-fluoview-fv1000.html) |
| 2.0 | 2008 | The date is that of a specification that Bio-Formats' authors have | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/olympus-fluoview-fv1000.html) |

## What opens it

| Program | What it does |
|---|---|
| [oiffile](https://github.com/cgohlke/oiffile) (Python) | reads both kinds |
| Bio-Formats (Java) | reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Olympus FluoView FV1000](https://bio-formats.readthedocs.io/en/stable/formats/olympus-fluoview-fv1000.html). Its authors have specifications but may not pass them on
- [oiffile documentation](https://www.cgohlke.com/docs/oiffile/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Olympus OIR](../o/olympus-oir.md): the format of later FluoView microscopes
- [TIFF](../t/tiff.md): the pictures inside
- An older FluoView format is a TIFF file with extra fields. It has a [page of its own at Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/olympus-fluoview-tiff.html)

## Technical specification

Each picture is a TIFF file with a settings file (`.pty`) beside it. The main settings file lists them. The folder may also have `.bmp`, `.txt`, `.roi` (marked areas) and `.lut` (colours) files. In an `.oib` file the entry `OibInfo.txt` gives the real names of the parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Olympus_FluoView_Image), CC0
- <https://bio-formats.readthedocs.io/en/stable/formats/olympus-fluoview-fv1000.html>
- [oiffile: README](https://github.com/cgohlke/oiffile)
