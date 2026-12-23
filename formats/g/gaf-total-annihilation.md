---
id: gaf-total-annihilation
name: "GAF (Total Annihilation)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gaf"]
mime_types: []
platforms: []
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "GAF (Total Annihilation)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["totalAnnihilationGAF"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# GAF (Total Annihilation)

GAF is a file format associated with Total Annihilation, a 1997 video game by Cavedog Entertainment. It apparently contains one or more raster graphics images.

## How to recognise it

More research needed. Files are observed to start with bytes `00 01 01 00`, followed by a field that likely tells the number of images in the file.

Names other tools give it: `Total Annihilation :gaf:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| kbot (Go, open source) | decodes the picture: "kbot gaf" exports the animation frames as PNG; it also documents the format |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; first frame only; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Might only decode the first image.)

## Documentation

### More links

- [Total Annihilation](https://en.wikipedia.org/wiki/Total_Annihilation)

## Samples

- <https://discmaster.textfiles.com/browse/4343/ClassicFond33.iso/objs/totala.rar/anims>
- [dexvert samples: totalAnnihilationGAF](https://sembiance.com/fileFormatSamples/image/totalAnnihilationGAF/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GAF_(Total_Annihilation)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GAF_(Total_Annihilation)), CC0
- <https://github.com/coreprime/kbot>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Gaf`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Gaf)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 447
