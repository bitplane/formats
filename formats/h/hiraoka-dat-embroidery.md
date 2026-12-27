---
id: hiraoka-dat-embroidery
name: "Hiraoka DAT embroidery"
also_known_as: ["DAT"]
kinds: ["vector"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Hiraoka"]
first_released: "<=2012"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "documentation", "samples", "original software", "reverse engineering"]
---

# Hiraoka DAT embroidery

A stitch file for Hiraoka's Schiffli machines, which sew the same pattern many times side by side on a long piece of cloth. The machines read it from plain DOS disks. It goes with the paper tape format T12.

## How to recognise it

Only the ending is known. `.dat` is used by many formats, and by at least three more for embroidery: see below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [EmStudio](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf) (Laesser, earlier Saurer; Windows) | imports |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes; its Schiffli part converts to and from T12 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm)
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm)
- [Wilcom EmbroideryStudio e2.0Q SP2 update](https://archive.org/details/manualzilla-id-5638306) (6 August 2012), page 13: a fix for the thread colours in the files of several machines

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

The maker's own program was not found. [Wilcom EmbroideryStudio](https://wilcom.com/embroiderystudio/download) has the format in its list. The setup files, from e4.2 to version 2027 of December 2026, are there without an account. The [14-day trial](https://wilcom.com/embroiderystudio/trial) needs an account and 64-bit Windows 11, but no dongle. It isn't the program that the format was made for.

Wilcom's program was not downloaded for this page.

## Related formats

- [Hiraoka VEP embroidery](../h/hiraoka-vep-embroidery.md): another Hiraoka format.
- [Saurer SLC embroidery (SAS, PLS)](../s/saurer-slc-embroidery.md): Hiraoka's machines can use this disk format too, with the ending `.pls`.
- [Barudan DAT embroidery](../b/barudan-dat-embroidery.md), [Sunstar DAT embroidery](../s/sunstar-dat-embroidery.md) and the older form of [Sierra Expanded embroidery (EYS, old DAT)](../s/sierra-expanded-embroidery.md) have the same ending and are other formats.

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.dat` is also a [knitting program for Shima Seiki machines](../s/shima-seiki-dat.md).

## Sources

- Date: <https://archive.org/details/manualzilla-id-5638306> (6 August 2012, names DAT, beside VEP, among the formats)
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm)
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm)
- [EmStudio V7 brochure](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf) (June 2026)
- [Wilcom: downloads](https://wilcom.com/embroiderystudio/download) and [trial](https://wilcom.com/embroiderystudio/trial)
