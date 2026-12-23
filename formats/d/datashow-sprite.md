---
id: datashow-sprite
name: "DataShow Sprite"
also_known_as: []
kinds: ["raster"]
extensions: ["spr"]
mime_types: []
platforms: []
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "DataShow Sprite"
  pronom: []
  wikidata: ["Q105851903"]
  loc: []
  dexvert: ["dataShowSprite"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# DataShow Sprite

DataShow Sprite (also called DataShow Icon) is a graphics file format associated with DataShow. For more information about DataShow, refer to [DataShow GRA](../d/datashow-gra.md).

A Sprite file stores a raster image, or a sequence of images to be animated.

The format is supported by DataShow v5.0A+, as well as all DataShow Pro versions.

## How to recognise it

A Sprite file starts with byte `0x0d`, followed by ASCII "`DataShow Icon`".

Names other tools give it: `DataShow Sprite`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- DataShow [Pro]: Refer to [DataShow GRA](../d/datashow-gra.md).

## Documentation

None found yet.

## Samples

- [show70.zip](http://cd.textfiles.com/cream/cream09/screen/show70.zip) → *.SPR
- [dexvert samples: dataShowSprite](https://sembiance.com/fileFormatSamples/image/dataShowSprite/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

Here's a way to view a Sprite file in DataShow Pro v1.4A (assumes you have a way to run DOS software):
- Put the SPR file in the same directory as SHOW.EXE.
- Run SHOW.EXE.
- At the main menu, press F7 (Graph).
- Select "Animation" from the pop-up menu.
- Select a number of colors. Try 16 first.
- In the Animation Center, press the "Load" button. Type the filename, and press enter.
- If the file has multiple images, use the "Frame" button to choose an image.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DataShow_Sprite>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DataShow_Sprite), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
