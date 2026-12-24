---
id: laesser-mst-embroidery
name: "Laesser MST embroidery"
also_known_as: ["MST"]
kinds: ["vector"]
extensions: ["mst"]
mime_types: []
platforms: []
developers: ["Laesser"]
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

# Laesser MST embroidery

A stitch file for Laesser's Schiffli machines, which sew the same pattern many times side by side on a long piece of cloth. Laesser's own program for these files is LEdit.

## How to recognise it

Only the ending is known.

## Versions and variants

- **Plain**: no colours are stored, so a program gives the threads its own standard colours.
- **Extended**: also holds the thread colours as RGB. Wilcom writes this form unless told not to, and warns that older machines and programs may misread it.

## What opens it

| Program | What it does |
|---|---|
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes |
| LEdit (Laesser) | reads, as told by Wilcom's help |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wilcom: saving designs as MST](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_laesser/Save_designs_to_MST_format.htm): what can be stored
- [Wilcom: digitizing for the Laesser head](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_laesser/Digitizing_for_Laesser_Schiffli_Head.htm)
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Saurer SLC embroidery (SAS, PLS)](../s/saurer-slc-embroidery.md), [Saurer SHC embroidery](../s/saurer-shc-embroidery.md), [Hiraoka DAT embroidery](../h/hiraoka-dat-embroidery.md): files of other Schiffli machines.

## Technical specification

No description of the bytes was found. Wilcom's help tells what a file can hold:

- stitches, with a choice of slow jumps
- stop codes, and a pause written as a stop
- thread trims
- a colour change, written as a needle pattern for the automatic thread changer (ATC) or as a stop
- twin sequins
- in the extended form, the RGB colour of each thread

The needles of the machine are 27.07 mm apart.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Wilcom: saving designs as MST](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_laesser/Save_designs_to_MST_format.htm)
- [Wilcom: digitizing for the Laesser head](https://docs.wilcom.com/embroiderystudio/26/en/OnlineHelp/Schiffli/schiffli_laesser/Digitizing_for_Laesser_Schiffli_Head.htm)
- [Wilcom: supported machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
