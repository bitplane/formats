---
id: separations-output-format
name: "Separations output format"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "2020"
date_basis: "sourced"
registry_ids:
  just_solve: "Separations output format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Separations output format

Separations output format is a raster picture file format using subtractive colours. It can only store one page, but it it can encode up to 255 separations, with the names of the separations included in the file, and supports up to sixteen bits per channel. Metadata (such as resolution, page numbers, etc) can also be optionally recorded.

Currently, the only known program that uses this format is [TeXnicard](https://fileformats.archiveteam.org/wiki/TeXnicard), whose source code repository includes the documentation of this file format.

## How to recognise it

The file starts with seven ASCII characters `SepOutF` and then the next byte has a value of one (the ASCII "start of header" control code).

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| TeXnicard (open source) | decodes the picture: its repository documents the format |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

The documentation is in the source code of TeXnicard, says the wiki. The server that holds it did not answer when this page was written.

## Samples

None recorded yet.

## Original software

TeXnicard, a program for making cards, writes the format. No copy was found: archive.org was searched, titles and full text, GitHub for a repository, and the address of the project on zzo38computer.org did not answer.

## Related formats

None known.

## Technical specification

Only what the wiki says is known here: one page, up to 255 named colours, up to 16 bits each.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Separations_output_format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Separations_output_format), CC0
