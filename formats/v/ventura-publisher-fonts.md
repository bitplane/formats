---
id: ventura-publisher-fonts
name: "Ventura Publisher fonts and width tables"
also_known_as: ["Ventura screen font", "Ventura printer font", "VFM", "Ventura width table"]
kinds: ["font"]
extensions: ["psf", "ega", "vga", "cga", "091", "b30", "w30", "xfn", "wid", "vfm"]
mime_types: []
platforms: ["DOS"]
developers: ["Ventura Software", "Xerox"]
first_released: "<=1987"
date_basis: "sourced limit: the manual of Bitstream Fontware for Ventura Publisher, 1987, makes these files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "MIME type"]
---

# Ventura Publisher fonts and width tables

The font files of Xerox Ventura Publisher for DOS: pictures of letters for the screen and for some printers, and tables of widths. The ending of a screen font tells for which screen it is made. The width description, `.vfm`, is plain text and fully described by the maker.

## How to recognise it

The binary fonts and `.wid` have no recorded first bytes. Go by the ending. A `.vfm` file is text and has the words `DEVICE`, `TYPEFACE` and `FACEID` near its beginning.

## Versions and variants

| Ending | What it is |
|---|---|
| `.ega`, `.vga`, `.cga` | screen fonts for these display cards; the EGA fonts have 91 by 72 dots per inch |
| `.091` | screen font of 91 by 91 dots per inch, made by Bitstream Fontware |
| `.psf` | screen font for PostScript printers' faces, turned from Adobe's `.abf` by `ABFTOFNT.EXE` |
| `.b30` | printer font for JLaser and Cordata laser printers |
| `.w30` | printer font for the AST TurboLaser |
| `.xfn` | printer font for the Xerox 4045 |
| `.sfp`, `.sfl` | soft fonts of the HP LaserJet, upright and sideways: HP's own format |
| `.wid` | width table; `OUTPUT.WID` is the usual one |
| `.vfm` | width description as text, from which a `.wid` is made |

## What opens it

| Program | What it does |
|---|---|
| Ventura Publisher for DOS | shows and prints with the fonts, and reads the width tables |
| VFMTOWID | makes a `.wid` from the `.vfm` files that a list names |
| WIDTOVFM | goes the other way |
| HPLTOFNT | turns HP LaserJet fonts into Ventura's format |
| Bitstream Fontware | makes screen fonts, printer fonts and widths |

## Documentation

- [Xerox Ventura Publisher 2.0 Reference Guide](https://archive.org/details/bitsavers_XeroxVentublisher2.0ReferenceGuide1988_18065981) (1988): Appendix K, with every line of a `.vfm`
- [Bitstream Fontware for Ventura Publisher](https://archive.org/details/bitsavers_monitermviking1VenturaFontware1987_2872947) (1987): the fonts for each screen and printer
- [Inside Xerox Ventura Publisher](https://archive.org/details/bitsavers_XeroxVentueroxVenturaPublisher2ed1989_36024313) (James Cavuoto, second edition, 1989): Table 5-2 lists the endings

## Samples

None recorded yet.

## Original software

- [Ventura Publisher 2.0](https://archive.org/details/venturapublisher-2.0)
- [Ventura Publisher 3.0, French](https://archive.org/details/ventura-publisher-3.0-fr-720k-flux)
- [Bitstream Fontware 2.0 for Xerox Ventura Publisher](https://archive.org/details/bitstreamfontwarev20_xeroxventurapublisher)

None of them was opened for this page.

## Related formats

- [Ventura Publisher](../v/ventura-publisher.md)
- [HP PCL soft font](../h/hp-pcl-soft-font.md): what `.sfp` and `.sfl` hold
- [Bitstream Fontware](../f/fontware-csd.md): the outlines that Fontware starts from

## Technical specification

Only the text form is described. A [`.vfm` file](https://archive.org/details/bitsavers_XeroxVentublisher2.0ReferenceGuide1988_18065981) has these lines:

| Word | Value |
|---|---|
| `DEVICE`, `TYPEFACE` | names |
| `FACEID` | number of the typeface |
| `SIZES` | sizes from 1 to 255; 255 means that every size is possible |
| `ATTRTYPE` | 1 medium, 2 bold, 5 medium italic, 6 bold italic |
| `UFACEID` | the typeface on the printer; always the same number as `FACEID` |
| `USTYLE` | the weight on the printer: 0 medium, 1 bold, 4 medium italic, 5 bold italic |
| `SFACEID`, `SSTYLE` | no longer used in version 2.0 |
| `TOP`, `BOT` | distance from the baseline to the top and to the bottom of the cell |
| `XMPY`, `XDIV`, `YMPY`, `YDIV` | factors that turn the numbers into a grid of 1/1200 inch |
| `DEVSPEC` | a text for the printer, for instance `JUNK/p` and `/l` with the names of the upright and the sideways font |
| `WIDTHS n` | then `n` widths, from character 32 on |
| `KERN n` | then `n` lines of two characters and a value, up to 1000 pairs |

The binary fonts are not described. A screen font may be 35 KB at most.

## Open questions and notes

- Lists of file endings also name `.075` for screen fonts of 75 by 75 dots per inch and `.sfi` for HP LaserJet fonts. The manuals above do not name them.
- The same lists name `.vmf` for "font characteristics". That is probably a slip for `.vfm`.
- Ventura ran under GEM. Whether its binary fonts are plain GEM fonts is not stated in these books.
- In the edition for Windows the program makes the width tables by itself, and the DOS tools are not included, says the [reference of version 4.1](https://archive.org/details/bitsavers_XeroxVentuerWindowsEdition4.1Reference1992_29142814) (1992).

## Sources

- [Xerox Ventura Publisher 2.0 Reference Guide](https://archive.org/details/bitsavers_XeroxVentublisher2.0ReferenceGuide1988_18065981)
- [Bitstream Fontware for Ventura Publisher](https://archive.org/details/bitsavers_monitermviking1VenturaFontware1987_2872947)
- [Inside Xerox Ventura Publisher](https://archive.org/details/bitsavers_XeroxVentueroxVenturaPublisher2ed1989_36024313)
