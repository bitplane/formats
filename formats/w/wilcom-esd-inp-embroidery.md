---
id: wilcom-esd-inp-embroidery
name: "Wilcom ESD, INP, EMC, EMX, ESL and ESS embroidery"
also_known_as: ["ESD", "INP", "EMC", "EMX", "ESL", "ESS"]
kinds: ["vector"]
extensions: ["esd", "inp", "emc", "emx", "esl", "ess"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Wilcom"]
first_released: "1983"
date_basis: "maker's page"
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

# Wilcom ESD, INP, EMC, EMX, ESL and ESS embroidery

The smaller formats of Wilcom, a maker of embroidery software since 1979. All of them are read by its present program EmbroideryStudio. They are kept on one page because so little is known of each; nobody says that they are built alike.

## How to recognise it

Only the endings are known. Other formats share some: `.emc` is also [EMC Editor](../c/c64-emc-editor.md) on the Commodore 64, and `.inp` is also [InterPainter](../i/interpainter.md). The Spanish table in the sources gives `.esd` to Barudan ("old format") and not to Wilcom.

## Versions and variants

| Ending | What it is | EmbroideryStudio |
|---|---|---|
| `.inp` | the design file of Wilcom CED ("Computer Embroidery Design"), Wilcom's first desktop system, of 1983. Shapes and settings, no stitches | reads |
| `.esd` | the design file of ES for DOS, of 1991. Wilcom calls it a machine format: blocks of stitches, stitch types and their settings, and an icon | reads |
| `.emc` | clip art for EmbroideryStudio | reads and writes |
| `.emx` | cross stitch design | reads. Only the program ES Cross Stitch writes it |
| `.ess` | for Schiffli machines, the large ones that make lace. The main format for machines that Wilcom fitted with its own servo control | reads and writes |
| `.esl` | also for Schiffli machines, for "RCC designs" only | reads and writes |

For Schiffli work EmbroideryStudio also has a `.dat` of Wilcom's own, "CED data condensed file". Two other `.dat` formats, by Laesser and Hiraoka, stand beside it in the same table.

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm) | see the table |
| [Wilcom Embroidery Web API](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/) | reads and writes `.emc`, reads `.emx` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm)
- [Wilcom: Wilcom INP format](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-14.htm): how each feature is turned into EMB
- [Wilcom: Schiffli file formats](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm) and [the table for version 28](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-17.htm)

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

[Wilcom EmbroideryStudio](https://wilcom.com/embroiderystudio/download). The setup files, from e4.2 to version 2027 of December 2026, are there without an account. The [14-day trial](https://wilcom.com/embroiderystudio/trial) needs an account and 64-bit Windows 11. It reads all six kinds, and writes `.emc`, `.ess` and `.esl`.

No copies were found of the programs that `.inp` and `.esd` were made for, CED and ES for DOS.

Wilcom's program was not downloaded for this page.

## Related formats

- [Wilcom EMB](../w/wilcom-emb-embroidery.md): what replaced ESD and INP
- [Wilcom tape codes](../w/wilcom-tape-codes.md): `.t04`, `.t10` and `.t15`, also for Schiffli machines
- [Saurer SLC](../s/saurer-slc-embroidery.md) and [Saurer SHC](../s/saurer-shc-embroidery.md): disks for Schiffli machines

## Technical specification

No description of the bytes was found. Wilcom's help says what an `.inp` design can hold: circles, rings, columns and areas with satin, several kinds of tatami, motifs and cross stitch; block lettering; hand-made and program stitches; backtracked and repeated sections; up to four layers of underlay; and commands such as jump, slow and fast, borer, tie, trim and stop, and those of Schiffli machines.

## Open questions and notes

- What "RCC" stands for isn't said.
- `.esd` and `.inp` are of the time of DOS and should be small and simple, but no file was found.

## Sources

- Date: https://wilcom.com/about (CED 1983, ES for DOS 1991; for the other formats no date was found)
- [Wilcom: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-5.htm), [INP](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-14.htm), [Schiffli](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-17.htm)
- [Wilcom: Schiffli file formats, version 26](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_setup/Supported_Schiffli_file_formats.htm)
- [Wilcom's Web API guide](https://apiguide.wilcom.com/documents/api-interface-specification/supported-formats/embroidery-formats/)
- [Mi Bordadora: table of formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) (Spanish)
- [Wilcom: downloads](https://wilcom.com/embroiderystudio/download) and [trial](https://wilcom.com/embroiderystudio/trial)
