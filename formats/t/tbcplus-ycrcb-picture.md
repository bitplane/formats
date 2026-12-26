---
id: tbcplus-ycrcb-picture
name: "TBCPlus picture (YCrCb)"
also_known_as: ["TBC", "P422"]
kinds: ["raster"]
extensions: ["tbc"]
mime_types: []
platforms: ["Amiga"]
developers: ["Great Valley Products"]
first_released: "<=1995"
date_basis: "sourced limit: the YCrCb loader for ImageFX"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "viewer or converter"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# TBCPlus picture (YCrCb)

Pictures from the TBCPlus, a card by Great Valley Products for large Amigas. It steadies the signal of a video recorder (that is what a time base corrector does) and can catch single pictures from it. They are stored as brightness and two colour differences, as in video, and not as red, green and blue.

## How to recognise it

Only the ending is known, from GraphicConverter's list. Captures of video discs made with [ld-decode](https://github.com/happycube/ld-decode) have the ending `.tbc` too and are something else.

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

- [YCrCb loader 1.01](https://aminet.net/package/gfx/ifx/YCrCb101) at Aminet: what the file is
- [ycbcr.datatype 1.0](https://aminet.net/package/util/dtype/ycbcrdatatype) at Aminet
- [TBCPlus](https://amiga.resource.cx/exp/tbcplus) at the Amiga Hardware Database: what the card does
- [GraphicConverter's list of formats](http://web.archive.org/web/20140527214439/http://www.lemkesoft.de/en/products/graphicconverter/key-features/import-and-export-formats/), saved in 2014, which gives the ending

## Samples

None recorded yet.

## Original software

- [YCrCb loader 1.01](https://aminet.net/package/gfx/ifx/YCrCb101) (1995) and [ycbcr.datatype 1.0](https://aminet.net/package/util/dtype/ycbcrdatatype) (1998) at Aminet

They were not unpacked for this page. The software of the card itself wasn't found.

## Related formats

- [IFF YUVN](../i/iff-yuvn.md): another picture of brightness and colour difference from a video card of the Amiga

## Technical specification

The card works with 8 bits in the pattern 4:2:2. That means that each pixel has its own brightness, while two neighbours share the two colour values. The datatype calls its description of the file `P422`, which fits. A file would then take 2 bytes for each pixel, if it isn't packed.

The order of the bytes and the head, if there is one, aren't known.

## Open questions and notes

- Both packages hold a guide of about 4,600 bytes that may tell more

## Sources

- Date: [YCrCb loader 1.01](https://aminet.net/package/gfx/ifx/YCrCb101), whose files are dated 6 September 1995
- [ycbcr.datatype 1.0](https://aminet.net/package/util/dtype/ycbcrdatatype)
- [TBCPlus](https://amiga.resource.cx/exp/tbcplus)
- [GraphicConverter's list of formats](http://web.archive.org/web/20140527214439/http://www.lemkesoft.de/en/products/graphicconverter/key-features/import-and-export-formats/)
