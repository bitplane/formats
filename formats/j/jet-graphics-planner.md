---
id: jet-graphics-planner
name: "Jet Graphics Planner"
also_known_as: []
kinds: ["vector"]
extensions: ["jgp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Dariusz Zolna"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Jet Graphics Planner"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jgp"]
opened_by: "open tool"
status: researched
needs: []
---

# Jet Graphics Planner

A character-set file from Jet Graphics Planner, a 1993 graphics program for the Atari 8-bit computers by Dariusz Zolna.

## How to recognise it

The file is exactly 2,054 bytes long and starts with an Atari executable header (`FF FF`, load address, end address) for a block of 2,048 bytes.

## Versions and variants

Only version 1.0 of the program was found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: a sheet of characters, 256 × 64, in four default colours. The colours are not in the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Jet Graphics Planner v1.0](https://archive.org/details/a8b_Jet_Graphics_Planner_v1.0_Small_1993_Zolna_Dariusz_pl)

## Samples

- [dexvert samples: jgp](https://sembiance.com/fileFormatSamples/image/jgp/)

## Original software

- [Jet Graphics Planner v1.0](https://archive.org/details/a8b_Jet_Graphics_Planner_v1.0_Small_1993_Zolna_Dariusz_pl), Atari 8-bit, 1993

## Related formats

None recorded yet.

## Technical specification

- 6 bytes: Atari executable header.
- 2,048 bytes: two 1,024-byte character sets, each character 8 bytes, 2 bits per pixel (Atari text mode with 4 colours). RECOIL draws each pair of rows using one row from each set in turn.
- No palette and no compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Jet_Graphics_Planner>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Jet_Graphics_Planner), CC0
- [recoil: `recoil.fu` line 18545](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18545)
- Author and year: [archive.org item title](https://archive.org/details/a8b_Jet_Graphics_Planner_v1.0_Small_1993_Zolna_Dariusz_pl)
