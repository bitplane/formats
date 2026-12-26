---
id: publishers-type-foundry-font
name: "Publisher's Type Foundry font"
also_known_as: ["ZSoft Type Foundry font", "XFR", "OTL"]
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["xfr", "otl", "asc"]
mime_types: []
platforms: ["Windows"]
developers: ["ZSoft"]
first_released: "<=1988"
date_basis: "sourced limit: the year of version 1.05 of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering", "samples", "date"]
---

# Publisher's Type Foundry font

Fonts drawn with Publisher's Type Foundry, a font editor for early Windows by ZSoft, the maker of PC Paintbrush. It has two editors: one for letters made of outlines and one for letters made of dots.

## How to recognise it

- **Bitmap font, `.xfr`:** by TrID's list, made from 78 files, the file starts with `02 1A`, and the text `HxdpMN` stands at offset 1,283
- **Text form, `.asc`:** by TrID's list, made from 4 files, the first lines are `Ascii Font Header`, `Version         = 5` and `Copyright       = `
- **Outline font, `.otl`:** only the ending is known

No file was at hand to check this.

## Versions and variants

The three kinds are different files of the same program. TrID's list notes that `.xfr` also goes with PC Paintbrush and with fonts for Ventura.

The `.asc` file is plain text. Words that TrID's list found in it are `NEW CHARACTER`, `F FILLABLE SPACING MANUALKERN`, `DEFAULTCHAR`, `INTERNALLEADING`, `EXTERNALLEADING`, `STRIKEOUTOFFSET`, `SUPERSCRIPTSIZE`, `SUBSCRIPTSIZE` and `DOUBLELOWERUNDERLINEOFFSET`.

## What opens it

| Program | What it does |
|---|---|
| Publisher's Type Foundry (Windows, closed) | the program itself, with the Outline Editor and the Bitmap Editor. By WinWorld's page it also handles fonts for HP LaserJet printers, GEM and Ventura, Windows and PageMaker, and PostScript |

## Documentation

No description was found.

- [TrID's definition of the bitmap font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xfr.trid.xml) and [of the text form](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/asc-tf.trid.xml)

## Samples

None recorded yet.

## Original software

- [Publisher's Type Foundry 1.05, 1.10 and 1.50](https://winworldpc.com/product/publishers-typefoundry/1x) (1988 to 1991) at WinWorld. PC Paintbrush for Windows comes with it

None of them was opened for this page.

## Related formats

- [PCX](../p/pcx.md): the pictures of PC Paintbrush, by the same maker

## Technical specification

The layouts aren't described anywhere that was found. The program can save the same font in several ways, among them Windows fonts and PostScript, whose layouts are known. So the files can be worked out from it. The text form is the best place to start, as it gives the names of the values.

## Open questions and notes

- Everything about `.otl`
- Whether the fonts of PC Paintbrush are the same as `.xfr`

## Sources

- [Publisher's Type Foundry at WinWorld](https://winworldpc.com/product/publishers-typefoundry/1x)
- [TrID's definition of the bitmap font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xfr.trid.xml)
- [of the text form](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/asc-tf.trid.xml)
