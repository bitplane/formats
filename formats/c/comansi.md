---
id: comansi
name: "ComAnsi"
also_known_as: []
kinds: ["text or character art"]
extensions: ["anc"]
mime_types: []
platforms: ["DOS"]
developers: ["Tobias Svensson", "Topologi Software"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "ComAnsi"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ComAnsi

ComAnsi (Compressed Ansi) is an incompatible variant of [ANSI Art](../a/ansi-art.md) format. It reduces the file size, but encodes the same data. It was developed by Tobias Svensson and Topologi Software.

The software includes these DOS utilities:
- ComAnsi - Convert ANSI Art to ComAnsi
- DeAnsi - Convert ComAnsi to ANSI Art
- ShowAnc - Display a ComAnsi or ANSI Art file

## How to recognise it

No signature was found. A file is like ANSI art, but without the `[` after each Escape character.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 1996 | The only version that was found | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ComAnsi) |

## What opens it

| Program | What it does |
|---|---|
| DeAnsi (DOS) | separate converter: the format only shortens ESC [ to ESC |

This comes from an independent secondary source. No files have been opened to test it.

### From the ArchiveTeam wiki

- [comansi.zip](https://www.sac.sk/download/pack/comansi.zip) - ComAnsi/DeAnsi v1.0 (for DOS)

## Documentation

### More links

- [Developer's website (2003 archive)](https://web.archive.org/web/20030803170629/http://hem.passagen.se/svto/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ANSI art](../a/ansi-art.md): what it is made from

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
