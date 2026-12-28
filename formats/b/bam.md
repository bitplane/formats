---
id: bam
name: "BAM"
also_known_as: ["BAMC"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bam"]
mime_types: []
platforms: ["Windows"]
developers: ["BioWare"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: "BAM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# BAM

An animated picture used by the Infinity Engine, on which the Baldur's Gate, Icewind Dale and Planescape: Torment games run. It holds creatures, spells, buttons and also fonts.

## How to recognise it

The file starts with `BAM V1  `, `BAM V2  ` or, if packed, `BAMCV1  `. The extension is `.bam`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| V1 | 1998 | 256 colours | [IESDP](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/bam_v1.htm) |
| BAMC V1 | not found | The same, packed with zlib | [GemRB](https://raw.githubusercontent.com/gemrb/gemrb/master/gemrb/plugins/BAMImporter/BAMImporter.cpp) |
| V2 | not found | Made of parts of larger textures | as above |

## What opens it

| Program | What it does |
|---|---|
| GemRB (open source) | decodes the picture: versions 1, compressed 1 and 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IESDP: BAM V1](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/bam_v1.htm), a description by players
### More links
- [Infinity Engine](https://en.wikipedia.org/wiki/Infinity_Engine)
- [List of Infinity Engine games](https://en.wikipedia.org/wiki/Category%3AInfinity_Engine_games)

## Samples

- [Demo of Baldur's Gate II](https://archive.org/details/ComputerGamingWorldCDBaldursGateIIShadowsOfAmnDisc1BG2DEMONovember2000): `Extra/override/Floattxt.BAM` on the disc, 16,049 bytes, 9 August 2000 (not opened). Most files of this kind are inside the `.bif` archives

## Original software

- [Baldur's Gate II: Shadows of Amn, demo](https://archive.org/details/ComputerGamingWorldCDBaldursGateIIShadowsOfAmnDisc1BG2DEMONovember2000), November 2000, for Windows
- [Baldur's Gate, disc 1](https://archive.org/details/bg-disc-1_202401), 1998, for Windows
- [Planescape: Torment](https://archive.org/details/planescape-torment-us-1999-win-1.0.0-goty), 1999, for Windows

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Metaformat files

- [Synalysis grammar file](https://www.synalysis.net/Grammars/bam.grammar) (for Hexinator / Synalize It!; [more details](https://fileformats.archiveteam.org/wiki/Synalysis_grammar_file))

From IESDP. The version 1 header holds the number of frames (2 bytes), the number of sequences (1 byte), the colour that is packed (1 byte), and the places of the frame list and the palette (4 bytes each). The parts of the file are: header, frames, sequences, palette, a table that says which frames a sequence shows, and the pixels. Only one colour, the see-through one, is packed as runs. A pure green (0, 255, 0) in the palette marks that colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Baldur's Gate](https://en.wikipedia.org/wiki/Baldur%27s_Gate_%28video_game%29) (21 December 1998, the first game with this engine)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BAM), CC0
- <https://raw.githubusercontent.com/gemrb/gemrb/master/gemrb/plugins/BAMImporter/BAMImporter.cpp>
- [IESDP: BAM V1](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/bam_v1.htm)
