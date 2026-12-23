---
id: brs-whale-s-voyage
name: "BRS (Whale's Voyage)"
also_known_as: ["BRS"]
kinds: ["raster"]
extensions: ["brs"]
mime_types: []
platforms: ["Amiga"]
developers: ["Neo Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "BRS (Whale's Voyage)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["whalesVoyageGraphic"]
opened_by: "open tool"
status: researched
needs: []
---

# BRS (Whale's Voyage)

.BRS is a raster graphics format associated with the video game Whale's Voyage, developed by Neo Software.

A BRS file is, at least for the most part, a slightly obfuscated [ILBM](../i/ilbm.md) file. The only obvious difference is that most of the [FourCC](https://fileformats.archiveteam.org/wiki/FourCC) codes are renamed.

## How to recognise it

Files start with ASCII "`NEO!`", and have "`NEOP`" at offset 8.

Names other tools give it: `Whale's Voyage graphic`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | separate converter: turns the file into an ordinary ILBM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [deark: `ilbm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ilbm.c), module `wv_brs`

### More links

- [Moby Games: Whale's Voyage](https://www.mobygames.com/game/10545/whales-voyage/) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: whalesVoyageGraphic](https://sembiance.com/fileFormatSamples/image/whalesVoyageGraphic/)

## Original software

None recorded yet.

## Related formats

- [ILBM](../i/ilbm.md): the format it hides

## Technical specification

From deark's source. The file is an ILBM file whose four-letter names were changed: `NEO!` stands for `FORM`, `NEOP` for `ILBM`, `NEOA` for `CAMG`, `NEOB` for `BMHD`, `NEOC` for `CMAP` and `NEOD` for `BODY`. The rest is as in ILBM.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BRS_(Whale's_Voyage)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BRS_(Whale%27s_Voyage)), CC0
- [dexvert: `src/format/image/whalesVoyageGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/whalesVoyageGraphic.js)
- [deark: `modules/ilbm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ilbm.c)
- [deark: `ilbm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/ilbm.c)
- [Wikipedia: Whale's Voyage](https://en.wikipedia.org/wiki/Whale%27s_Voyage)
