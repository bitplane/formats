---
id: saurer-slc-embroidery
name: "Saurer SLC embroidery (SAS, PLS)"
also_known_as: ["SLC", "Saurer Low Level Code", "SAS", "PLS"]
kinds: ["vector"]
extensions: ["sas", "pls"]
mime_types: []
platforms: []
developers: ["Saurer"]
first_released: ""
date_basis: "no source"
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
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes `.sas`, listed as "Saurer SLC"; its Schiffli part converts both endings to and from the tape formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm): what SLC stands for, and the disks
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm): the table of machines, endings and tapes
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Saurer SHC embroidery](../s/saurer-shc-embroidery.md): Saurer's High Level Code.
- [Laesser MST embroidery](../l/laesser-mst-embroidery.md), [Hiraoka DAT embroidery](../h/hiraoka-dat-embroidery.md): files of other Schiffli machines.
- Lists of endings give `.sas` to the Orchida embroidery system as well. They also give it the endings of Tajima, Eltac and Fortron files, so it may only be a program that opens this format.

## Technical specification

No description of the layout was found.

## Open questions and notes

- Whether a `.sas` and a `.pls` file differ in more than the ending is not known.

## Sources

- Date: no source
- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm)
- [Wilcom: conversions](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_rcc/Supported_RCC_INC_conversions.htm)
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
