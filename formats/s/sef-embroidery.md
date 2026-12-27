---
id: sef-embroidery
name: "SEF embroidery"
also_known_as: ["SEF xp"]
kinds: ["vector"]
extensions: ["sef"]
mime_types: []
platforms: ["Windows"]
developers: ["Saurer", "Laesser"]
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
needs: ["date", "samples"]
---

# SEF embroidery

The single design file of EmStudio, a program for Schiffli embroidery machines, which sew the same pattern many times side by side on a long piece of cloth. Saurer made EmStudio, and it now belongs to Lässer. DRAWings 8 PRO can write the format too, and calls it "SEF xp".

No published layout was found. **The layout below is our own reading** of five files that one program, Wings My Editor, wrote. The stitches are stored much as in [EXP](../m/melco-exp-embroidery.md), after a header with the colours and a small picture.

## How to recognise it

In five files from My Editor, the first byte is hex `17`. The four bytes after it, low byte first, are the length of the first part. The second part comes straight after that, and starts with `18 00 00 00 00 DA`. The file ends with `80 7F 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/) (Laesser, earlier Saurer; Windows) | "import and export of SEF and LGF" |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes, as "SEF xp (.sef)" |
| Wings My Editor | wrote the sample files |

The line on DRAWings comes from its maker's own page, and was not tried. My Editor's files were opened for the layout below.

## Documentation

- [EmStudio V7 brochure](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf) (Lässer, June 2026): the name, and which versions have it
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ): the name only

Two searches found no layout and no open reader.

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): files of 1,704 to 3,805 bytes, made with Wings My Editor. The same designs are there in many other formats. Opened here, and used for the layout below.

## Original software

[EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/). The [brochure of version 7](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf) has the line "Support of single file format sef", and marks it for versions 5, 6 and 7 as a feature for Saurer's machines. The program was [Saurer's](https://www.textileworld.com/textile-world/new-products/2007/08/saurer-updates-emstudio-software) in 2007 and is Lässer's today. Version 7 runs on Windows 10 and 11. Lässer rents it out through its [web shop](https://shop.laesser.ch/), which needs an account. No free version was found.

The program was not downloaded for this page.

## Related formats

None known.

## Technical specification

This is our own reading, for files as Wings My Editor writes them. Numbers have the low byte first. In the first table, places and lengths are in hex; *n* is the number of colours.

### First part

| Place | Length | Content |
|---|---|---|
| 0 | 1 | hex `17` |
| 1 | 4 | length of the rest of this part, from place 5 |
| 5 | 2 | width of the design in 0.1 mm |
| 7 | 2 | height of the design in 0.1 mm |
| 9 | 4 | number of records in the second part, commands included |
| D | 4 | number of changes of colour |
| 11 | E | zeros |
| 1F | 2 | length of all that follows the list of colours |
| 21 | 2 | number of colours |
| 23 | 4 × *n* | the colours: 0, red, green, blue |
| then | 2 | length of the packed pixels |
| | 400 | palette of the picture, 256 colours: blue, green, red, 0. Colour 0 is black, for the background; next come the *n* colours of the design |
| | | packed pixels |

The picture is 80 × 60 pixels, one byte each, bottom row first. It is packed in runs. A byte from 1 to 127 tells how many plain bytes follow. A byte from 128 up means that the next byte is repeated, 256 less that byte times.

The first six colours have their own numbers in the picture. From the seventh on the numbers are others: 164, 7, 249, 250 and so on up to 255 for the fifteenth. From 164 on, the palette has fixed colours, not those of the design, so the picture shows such parts in the wrong colour. Take the colours from the list.

### Second part

| Length | Content |
|---|---|
| 6 | hex `18 00 00 00 00 DA`, meaning not known |
| 4 | length of the records |
| | records |

| Record | Meaning |
|---|---|
| *x y* | a stitch: how far to go, one signed byte each, in 0.1 mm; up is positive |
| `80 00` *x y* | a jump, the same way |
| `80 01 00 00` to `80 0F 00 00` | change to colour 1 to 15. The first record is `80 01 00 00`. After 15 it goes back to 1 |
| `80 10 00 00` | cut the thread |
| `80 7F 00 00` | end; the last record |

*x* and *y* go from -127 to 127, as hex `80` marks a command.

**Tested on** all five files, against the DST and EXP files that the same program wrote for the same designs. The rules were worked out on two files and then held for the other three as they were, with one thing added: that the colour goes back to 1 after 15 is known from a single file, the only one with more than ten colours. All 298 stitches are there, with no difference in place, and in the same order as the changes of colour and the cuts. The size and all counts and lengths in the headers are right. All five pictures unpack to 4800 pixels, and 283 of the 298 stitches have a coloured pixel on or beside their place. Every byte was read; the only ones without a known meaning are hex `17` and the six at the start of the second part.

## Open questions and notes

- That Saurer made the format is our conclusion: EmStudio was Saurer's program, and its brochure names SEF for Saurer's machines only in versions 5 and 6. No page says it outright, and none tells since when there is a SEF.
- The layout is proven for files of My Editor only. A file from DRAWings would show whether the fixed bytes can change, and whether the picture can have another size.
- What number the sixteenth colour has in the picture isn't clear: one file has that many.

## Sources

- Date: no source
- The five sample files, for the layout
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
- [Lässer: EmStudio](https://laesser.ch/produkte/schiffchen-stickerei-software/emstudio/) and the [brochure of version 7](https://laesser.ch/wp-content/uploads/2023/06/Prospekt_EmStudio_V7_06-26_EN.pdf)
- [Textile World on EmStudio 2.20](https://www.textileworld.com/textile-world/new-products/2007/08/saurer-updates-emstudio-software) (2007): Saurer as its maker
