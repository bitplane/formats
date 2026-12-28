---
id: gunold-pch-embroidery
name: "Gunold PCH embroidery"
also_known_as: ["PCH", "Punch and Stitch"]
kinds: ["vector"]
extensions: ["pch"]
mime_types: []
platforms: []
developers: ["Gunold"]
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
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

# Gunold PCH embroidery

"Punch and Stitch", the design file of Gunold's embroidery design software. It holds shapes and the settings for their stitches.

## How to recognise it

Only the ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-13.htm) | reads it, as "Gunold APS design format" |
| Wings XP and Wings2000 | read it, by a [Spanish table of formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: Gunold PCH format](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-13.htm): what each feature becomes in EMB

Two searches found no layout and no open reader.
- [Wilcom: the formats of TrueSizer 7.1](http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179), 23 October 2002: `.pch` and [`.stc`](../g/gunold-stc-embroidery.md), both "Gunold APS"

## Samples

None recorded yet.

## Original software

Gunold's own program was not found. [Wilcom EmbroideryStudio](https://wilcom.com/embroiderystudio/download) has the format in its list. The setup files, from e4.2 to version 2027 of December 2026, are there without an account. The [14-day trial](https://wilcom.com/embroiderystudio/trial) needs an account and 64-bit Windows 11, but no dongle. It isn't the program that the format was made for.

Wilcom's program was not downloaded for this page.

## Related formats

- [Gunold STC](../g/gunold-stc-embroidery.md): the finished stitches
- [Wilcom EMB](../w/wilcom-emb-embroidery.md)

## Technical specification

No description of the bytes was found. By Wilcom's help a design can hold:

| Kind | What there is |
|---|---|
| Outlines | parallel, serial, block, run, incline, manual |
| Stitches | satin, ceding, random ceding, step, piping, OBI, zigzag, cross, photo |
| Underlay | none, single, edge, zigzag, cross, the edge ones with zigzag or cross, netting, double and triple zigzag |
| Areas | holes; filling with a form, a vector or a block |
| Settings | pitch, length, angle, compensation, corners, short and long stitches, random edges, branches, styles, patterns |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".PCH (Gunold APS)")
- [Wilcom: Gunold PCH format](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-13.htm) and [design files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm)
- [Mi Bordadora: table of formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) (Spanish)
- [Wilcom: downloads](https://wilcom.com/embroiderystudio/download) and [trial](https://wilcom.com/embroiderystudio/trial)
