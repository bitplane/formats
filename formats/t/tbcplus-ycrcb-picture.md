---
id: tbcplus-ycrcb-picture
name: "TBCPlus picture (YCrCb)"
also_known_as: ["TBC", "P422"]
kinds: ["raster"]
extensions: ["tbc"]
mime_types: []
platforms: ["Amiga"]
developers: ["Great Valley Products"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# TBCPlus picture (YCrCb)

Pictures from the TBCPlus, a card by Great Valley Products for large Amigas. It steadies the signal of a video recorder (that is what a time base corrector does) and can catch single pictures from it. They are stored as brightness and two colour differences, as in video, and not as red, green and blue.

## How to recognise it

The file begins with `P422` (`50 34 32 32`). That is how ycbcr.datatype tells it from other files. The ending `.tbc` is from GraphicConverter's list. Captures of video discs made with [ld-decode](https://github.com/happycube/ld-decode) have the ending `.tbc` too and are something else.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Software of the TBCPlus card (Amiga, closed) | writes the file |
| YCrCb loader for ImageFX (Amiga, closed) | reads it; people who paid also got a saver |
| ycbcr.datatype (Amiga, closed) | lets Amiga programs read it in 24 bits |
| GraphicConverter (Macintosh, closed) | reads it, by its own list |

## Documentation

No description of the bytes was found.

- [YCrCb loader 1.01](https://aminet.net/package/gfx/ifx/YCrCb101) at Aminet: the guide in the package tells what the file is
- [ycbcr.datatype 1.0](https://aminet.net/package/util/dtype/ycbcrdatatype) at Aminet: the guide in the package tells more about the colours. The small file `Devs/Datatypes/P422` has the mark
- [TBCPlus](https://amiga.resource.cx/exp/tbcplus) at the Amiga Hardware Database: what the card does
- [GraphicConverter's list of formats](http://web.archive.org/web/20140527214439/http://www.lemkesoft.de/en/products/graphicconverter/key-features/import-and-export-formats/), saved in 2014, which gives the ending
- [Review of the TBCPlus](https://archive.org/details/australian-commodore-and-amiga-review-the-volume-11-issue-10-1994-10-storm-front-studios-au) in Australian Commodore and Amiga Review, October 1994

## Samples

None recorded yet. There are none in the two packages.

## Original software

- [YCrCb loader 1.01](https://aminet.net/package/gfx/ifx/YCrCb101) (1995) and [ycbcr.datatype 1.0](https://aminet.net/package/util/dtype/ycbcrdatatype) (1998) at Aminet

These are the readers. The software of the card itself wasn't found.

## Related formats

- [IFF YUVN](../i/iff-yuvn.md): another picture of brightness and colour difference from a video card of the Amiga

## Technical specification

The card works with 8 bits in the pattern 4:2:2. That means that each pixel has its own brightness, while two neighbours share the two colour values. The mark `P422` fits.

By the guides, the values follow the standard for digital television, CCIR 601 (now ITU-R BT.601). Y is the brightness, Cr is red less brightness and Cb is blue less brightness.

The order of the bytes behind the mark isn't described. The author of the two readers found it out himself, and his guides don't give it.

## Open questions and notes

- Files that were saved with the switch Colour Kill can't be loaded, by the guide of the loader. So they must differ in some way
- The datatype was tested only with whole frames in colour

## Sources

- Date: the guide of [YCrCb loader 1.01](https://aminet.net/package/gfx/ifx/YCrCb101), which gives 1993 for TBCPlus
- Mark: [ycbcr.datatype 1.0](https://aminet.net/package/util/dtype/ycbcrdatatype), with the [description of such files](https://wiki.amigaos.net/wiki/Datatypes_Library) in the AmigaOS wiki
- [TBCPlus](https://amiga.resource.cx/exp/tbcplus)
- [GraphicConverter's list of formats](http://web.archive.org/web/20140527214439/http://www.lemkesoft.de/en/products/graphicconverter/key-features/import-and-export-formats/)
