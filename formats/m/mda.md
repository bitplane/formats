---
id: mda
name: "MDA"
also_known_as: []
kinds: ["raster"]
extensions: ["mda", "mdp"]
mime_types: []
platforms: []
developers: []
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: "MDA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["microDesign"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# MDA

MicroDesign Area (MDA) and MicroDesign Page (MDP) are monochrome raster graphics formats with simple lossless compression used by the MicroDesign family of programs on the [Amstrad PCW](https://fileformats.archiveteam.org/wiki/Amstrad_PCW). MDA represents images of arbitrary size, whereas MDP represents the whole of one of a small set of fixed page sizes, and has a little extra metadata associated with that purpose.

Due to the nature of the Amstrad PCW's display, each pixel in this format should be treated as being twice as tall as it is wide.

The MDA format comes in two related versions: one that was produced/consumed by MicroDesign PCW version 2, and a later one with more compression used by MicroDesign 3.

A few other PCW programs could use images in this format; notably, [LocoScript](https://fileformats.archiveteam.org/wiki/LocoScript) version 4 documents could reference MDA version 3 files.

(FIXME: do these formats have any resemblance to the .DR(?) format used on the Amstrad CPC [MicroDesign](http://www.cpcwiki.eu/index.php/MicroDesign) or [MicroDesign Plus](http://www.cpcwiki.eu/index.php/MicroDesign_Plus)?)

## How to recognise it

Names other tools give it: `MicroDesign data`, `MicroDesign Area bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm mdatopbm | decodes the picture |
| mdatopbm | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) includes the [mdatopbm](http://netpbm.sourceforge.net/doc/mdatopbm.html) and [pbmtomda](http://netpbm.sourceforge.net/doc/pbmtomda.html) tools to convert from and to these formats.

## Documentation

- MicroDesign Page (.MDP) & Area (.MDA) File Specifications, Creative Technology, 1992
  - [Online HTML version](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.html) with extra annotations
  - [PDF scan of original](http://www.chiark.greenend.org.uk/~jacobn/cpm/mdaspec.pdf)

## Samples

- [dexvert samples: microDesign](https://sembiance.com/fileFormatSamples/image/microDesign/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MDA>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MDA), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/microDesign.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/microDesign.js)
