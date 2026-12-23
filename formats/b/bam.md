---
id: bam
name: "BAM"
also_known_as: ["BAMC"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bam"]
mime_types: []
platforms: []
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
needs: ["samples", "original software"]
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

None recorded yet.

## Original software

None recorded yet.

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
