---
id: gaf-total-annihilation
name: "GAF (Total Annihilation)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gaf"]
mime_types: []
platforms: ["Windows"]
developers: ["Cavedog Entertainment"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "GAF (Total Annihilation)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["totalAnnihilationGAF"]
opened_by: "open tool"
status: researched
needs: []
---

# GAF (Total Annihilation)

GAF is the format for the moving pictures of Total Annihilation, a strategy game from 1997 by Cavedog Entertainment. One file holds several animations, each with several pictures.

## How to recognise it

Extension `.gaf`. Files begin with `00 01 01 00` (TrID, from 201 files). The number of animations comes next.

Names other tools give it: `Total Annihilation :gaf:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [kbot](https://github.com/coreprime/kbot) (Go) | saves every picture as PNG; can also build new files; has a full description |
| PNGCrushCS (C#) | reads the first picture; gives no source for its layout |
| XnView | listed by the ArchiveTeam wiki, which says that it may only show the first picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [kbot: GAF](https://github.com/coreprime/kbot/blob/main/docs/formats/gaf.md): full description
- [Wikipedia: Total Annihilation](https://en.wikipedia.org/wiki/Total_Annihilation)

## Samples

- <https://discmaster.textfiles.com/browse/4343/ClassicFond33.iso/objs/totala.rar/anims>
- [dexvert samples: totalAnnihilationGAF](https://sembiance.com/fileFormatSamples/image/totalAnnihilationGAF/)

## Original software

- Total Annihilation (1997), Windows game

## Related formats

- [Total Annihilation maps](../t/total-annihilation-tnt.md) and [map sections](../t/total-annihilation-sct.md): the ground of the same games

## Technical specification

From kbot: little-endian. A 12-byte header, then the place of each animation. Each animation has a 40-byte header with its number of pictures, and a list of the pictures with the time each is shown. A picture has a 24-byte header with its size and centre. Pixels are one byte each and can be packed in runs of transparent pixels. A picture can also be put together from several others.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GAF_(Total_Annihilation)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GAF_(Total_Annihilation)), CC0
- <https://github.com/coreprime/kbot>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Gaf`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Gaf)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 447
- [kbot: GAF](https://github.com/coreprime/kbot/blob/main/docs/formats/gaf.md)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Total Annihilation game data)
