---
id: saurer-shc-embroidery
name: "Saurer SHC embroidery"
also_known_as: ["SHC", "Saurer High Level Code"]
kinds: ["vector"]
extensions: ["pat"]
mime_types: []
platforms: []
developers: ["Saurer"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Saurer SHC embroidery

SHC, "Saurer High Level Code", is a disk format for Saurer's Schiffli embroidery machines, such as the Pentamat. The files end in `.pat`, on plain DOS disks.

## How to recognise it

Only the ending is known. Many other formats use `.pat`, for quilting patterns and for fill patterns of paint programs.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/) (Laesser, earlier Saurer; Windows) | reads, edits and converts; version 2.20 of 2007 had an "SHC Editor" |
| [Melco DesignShop](https://www.melco-service.com/docs/DS_V9_090309/Working_with_Files_in_DesignShop.htm) | in its list of files to open, as "Saurer SHC (*.pat)" |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm) | converts between SHC and the T20 paper tape format, in one direction only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm): what SHC stands for
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm)
- [Melco DesignShop 9: working with files](https://www.melco-service.com/docs/DS_V9_090309/Working_with_Files_in_DesignShop.htm)
- [EmStudio V7 brochure](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf) (Lässer, June 2026): the formats it takes, and the editor iSed for SHC

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

[EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/). It was [Saurer's own program](https://www.textileworld.com/textile-world/new-products/2007/08/saurer-updates-emstudio-software) in 2007, when version 2.20 ran on Windows 2000, XP and Vista. Today Lässer makes it, and version 7 runs on Windows 10 and 11. Lässer rents it out through its [web shop](https://shop.laesser.ch/), which needs an account. No free version was found.

The program was not downloaded for this page.

## Related formats

- [Saurer SLC embroidery (SAS, PLS)](../s/saurer-slc-embroidery.md): Saurer's Low Level Code, for the same machines.

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.pat` is the ending of many formats. Others for needlework are [PCStitch](../p/pcstitch-pattern.md), [DesignaKnit](../d/designaknit-stitch-pattern.md), [Jane Greenoff's program](../j/jane-greenoff-cross-stitch.md) and [Innova quilting machines](../i/innova-autopilot-pat.md).

## Sources

- Date: <https://www.textileworld.com/textile-world/new-products/2007/08/saurer-updates-emstudio-software> (20 August 2007, the "SHC Editor" of EmStudio 2.20)
- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm)
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm)
- [Melco DesignShop 9: working with files](https://www.melco-service.com/docs/DS_V9_090309/Working_with_Files_in_DesignShop.htm)
- [Lässer: EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/) and the [brochure of version 7](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf)
- [Textile World on EmStudio 2.20](https://www.textileworld.com/textile-world/new-products/2007/08/saurer-updates-emstudio-software) (2007): Saurer as its maker
