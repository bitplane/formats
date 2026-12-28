---
id: great-notions-gnc-embroidery
name: "Great Notions GNC embroidery"
also_known_as: ["GNC", "Great Notions Condensed"]
kinds: ["vector"]
extensions: ["gnc"]
mime_types: []
platforms: ["Windows"]
developers: ["Great Notions"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Great Notions GNC embroidery

"Great Notions Condensed": a design of the pattern seller Great Notions that is kept as outlines and not as finished stitches.

## How to recognise it

Only the ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [APS-Ethos 6.00](http://web.archive.org/web/20040910171549/http://aps-ethos.com:80/TNewsletter.pdf) (CadCam Technology) | "Great Notions Import (GNC)": takes the outlines and makes the stitches itself |
| [Embroidery programs supported by OESD](https://support.oesd.com/article/152-formats-supported) | open |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm) | reads |
| [Melco DesignShop 9](https://www.melco-service.com/docs/DS_V9_090309/Working_with_Files_in_DesignShop.htm) | reads |
| [BERNINA embroidery software](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm) | its help names GNC as an outline format, whose designs can't be read directly |

[libembroidery](https://github.com/Embroidermodder/libembroidery) lists it, but its reader is empty.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two searches found no layout and no open reader.
- [Manual of the Amazing Box II](https://archive.org/details/manualzilla-id-7427101) (listed there under White W3300) and [of the Mini Amazing Box II](https://archive.org/details/manualzilla-id-7436140): GNC is "a scalable format used with Amazing Designs software". The program Smart Sizer Gold makes such a design larger or smaller and works out the stitches again

## Samples

None recorded yet.

## Original software

No program by Great Notions was found. [Wilcom EmbroideryStudio](https://wilcom.com/embroiderystudio/download) has the format in its list. The setup files, from e4.2 to version 2027 of December 2026, are there without an account. The [14-day trial](https://wilcom.com/embroiderystudio/trial) needs an account and 64-bit Windows 11, but no dongle. It isn't the program that the format was made for.

Wilcom's program was not downloaded for this page.

## Related formats

- [Melco CND](../c/condensed-embroidery-cnd.md): the condensed format of Melco
- [Generations GEN](../g/generations-gen-embroidery.md): the maker of Generations gives `.gnc` as an ending of its own program. Whether it is the same file isn't known

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.gnc` is better known as the ending of GnuCash's account books, which aren't pictures.

## Sources

- Date: <http://web.archive.org/web/20040910171549/http://aps-ethos.com:80/TNewsletter.pdf> (March 2004, version 6.00 can import GNC)
- [Melco: working with files in DesignShop](https://www.melco-service.com/docs/DS_V9_090309/Working_with_Files_in_DesignShop.htm)
- [Wilcom: design files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm)
- [BERNINA: design files](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm)
- [libembroidery: `format-gnc.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-gnc.c)
- [APS-Ethos newsletter](http://web.archive.org/web/20040910171549/http://aps-ethos.com:80/TNewsletter.pdf) (March 2004)
- [OESD: formats supported](https://support.oesd.com/article/152-formats-supported)
- [Wilcom: downloads](https://wilcom.com/embroiderystudio/download) and [trial](https://wilcom.com/embroiderystudio/trial)
