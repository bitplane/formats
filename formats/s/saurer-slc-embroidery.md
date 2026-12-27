---
id: saurer-slc-embroidery
name: "Saurer SLC embroidery (SAS, PLS)"
also_known_as: ["SLC", "Saurer Low Level Code", "SAS", "PLS"]
kinds: ["vector"]
extensions: ["sas", "pls"]
mime_types: []
platforms: []
developers: ["Saurer"]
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
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Saurer SLC embroidery (SAS, PLS)

SLC, "Saurer Low Level Code", is a disk format for Schiffli embroidery machines, which sew the same pattern many times side by side on a long piece of cloth. Wilcom uses the ending `.sas` for Saurer's machines and `.pls` for other makers' machines that take the same disks. The disks are plain DOS disks.

## How to recognise it

Only the endings are known.

## Versions and variants

Wilcom's help lists these machines. The last column is the paper tape format that goes with each.

| Machine | Ending | Tape |
|---|---|---|
| Saurer | `.sas` | T18 |
| Saurer Pentamat | `.sas` | T20 |
| Zangs | `.pls` | T11 |
| Hiraoka | `.pls` | T12 |
| Comerio | `.pls` | T13 |
| Plauen Pentamat | `.pls` | T22 |

Saurer's Pentamat also takes two more disk formats: NWD (`.nwd`) and [SHC](../s/saurer-shc-embroidery.md) (`.pat`).

## What opens it

| Program | What it does |
|---|---|
| [EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/) (Laesser, earlier Saurer; Windows) | takes SLC among its standard formats, and has a converter for LGF, SHC and SLC |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes `.sas`, listed as "Saurer SLC"; its Schiffli part converts both endings to and from the tape formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm): what SLC stands for, and the disks
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm): the table of machines, endings and tapes
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Wilcom EmbroideryStudio e2.0Q SP2 update](https://archive.org/details/manualzilla-id-5638306) (6 August 2012), page 13: a fix for the thread colours in the files of several machines
- [EmStudio V7 brochure](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf) (Lässer, June 2026)

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

[EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/). It was [Saurer's own program](https://www.textileworld.com/textile-world/new-products/2007/08/saurer-updates-emstudio-software) in 2007. Today Lässer makes it, and version 7 runs on Windows 10 and 11. Lässer rents it out through its [web shop](https://shop.laesser.ch/), which needs an account. No free version was found.

The program was not downloaded for this page.

## Related formats

- [Saurer SHC embroidery](../s/saurer-shc-embroidery.md): Saurer's High Level Code.
- [Laesser MST embroidery](../l/laesser-mst-embroidery.md), [Hiraoka DAT embroidery](../h/hiraoka-dat-embroidery.md): files of other Schiffli machines.
- Lists of endings give `.sas` to the Orchida embroidery system as well. They also give it the endings of Tajima, Eltac and Fortron files, so it may only be a program that opens this format.

## Technical specification

No description of the layout was found.

## Open questions and notes

- Whether a `.sas` and a `.pls` file differ in more than the ending is not known.

## Sources

- Date: <https://archive.org/details/manualzilla-id-5638306> (6 August 2012, names SAS among the formats)
- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm)
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm)
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Lässer: EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/) and the [brochure of version 7](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf)
- [Textile World on EmStudio 2.20](https://www.textileworld.com/textile-world/new-products/2007/08/saurer-updates-emstudio-software) (2007): Saurer as its maker
