---
id: comansi
name: "ComAnsi"
also_known_as: []
kinds: ["text or character art"]
extensions: ["anc"]
mime_types: []
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "ComAnsi"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# ComAnsi

ComAnsi (Compressed Ansi) is an incompatible variant of [ANSI Art](../a/ansi-art.md) format. It reduces the file size, but encodes the same data. It was developed by Tobias Svensson and Topologi Software.

The software includes these DOS utilities:
- ComAnsi - Convert ANSI Art to ComAnsi
- DeAnsi - Convert ComAnsi to ANSI Art
- ShowAnc - Display a ComAnsi or ANSI Art file

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| DeAnsi (DOS) | separate converter: the format only shortens ESC [ to ESC |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [comansi.zip](https://www.sac.sk/download/pack/comansi.zip) - ComAnsi/DeAnsi v1.0 (for DOS)

## Documentation

### More links

- [Developer's website (2003 archive)](https://web.archive.org/web/20030803170629/<http://hem.passagen.se/svto/)>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ANSI Art](../a/ansi-art.md)
- [ASD Archiver](https://fileformats.archiveteam.org/wiki/ASD_Archiver) - for other software by the same author

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The format simply replaces every occurrence of the ESC [ byte sequence with ESC.

The README.DOC file included with the software (v1.0) briefly describes the format, but with an unfortunate clerical error that makes it completely wrong.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ComAnsi>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ComAnsi), CC0
