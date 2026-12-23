---
id: neochrome-animation
name: "NEOchrome Animation"
also_known_as: []
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NEOchrome Animation"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# NEOchrome Animation

NEOchrome Animation is a simple animation format, presumably associated with the NEOchrome graphics editor for Atari ST (see also [NEOchrome](../n/neochrome.md)).

## How to recognise it

Files start with signature bytes `ba be eb ea`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)

## Samples

- [BIRD2.ANI](http://cd.textfiles.com/atarilibrary/atari_cd01/CYBER/DEMO.67/BIRD2.ANI)
- [dexvert samples: neochromeAnimation](https://sembiance.com/fileFormatSamples/video/neochromeAnimation/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

A file consists of a 22-byte header, followed by the image data.

It is apparently a 16-color paletted format, but no palette is stored in the file. It's not clear whether it uses a predefined palette, or if the palette must come from some other source.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NEOchrome_Animation), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
