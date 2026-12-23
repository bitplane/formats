---
id: pld-photoline
name: "PLD (PhotoLine)"
also_known_as: []
kinds: ["raster"]
extensions: ["pld"]
mime_types: []
platforms: []
developers: []
first_released: ">=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "PLD (PhotoLine)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["photoLinePLD"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# PLD (PhotoLine)

PLD is the native layered raster and vector graphics format of the PhotoLine graphics software. It is presumably a proprietary format.

## How to recognise it

At least some PLD files begin with ASCII "`Photo Line Document`".

Names other tools give it: `PhotoLine :pld:`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | preview only: steps over the wrapper and hands back the one JPEG or PNG inside; the layers are not read |
| PhotoLine (current, closed) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PhotoLine](https://www.pl32.com/)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

### More links

- [PhotoLine](https://en.wikipedia.org/wiki/PhotoLine)

## Samples

- [PhotoLine forum → Samples](http://www.pl32.com/forum3/viewforum.php?f=14)
- [dexvert samples: photoLinePLD](https://sembiance.com/fileFormatSamples/image/photoLinePLD/)
- PhotoLine forum

## Original software

- PhotoLine; Windows, macOS; current program; trial terms not stated
- Where: yes, current product
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the JPEG or PNG inside is a preview made when saving, by a report of the makers' words on the XnView forum

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PLD_(PhotoLine)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PLD_(PhotoLine)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PhotoLine/PhotoLineReader.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PhotoLine/PhotoLineReader.cs)
- <https://www.pl32.com/>
- <http://www.pl32.com/forum3/viewforum.php?f=14>
- <https://newsgroup.xnview.com/viewtopic.php?p=86053>
