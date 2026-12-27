---
id: design-creator-can-embroidery
name: "Design Creator outline (CAN)"
also_known_as: ["CAN"]
kinds: ["vector"]
extensions: ["can"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Design Creator outline (CAN)

The working file of 6D and 5D Design Creator, a Windows program that makes embroidery from a picture. It keeps the outlines of a design, and not the stitches: those are saved in a file of their own. The picture the outlines were made from can be in it too.

## How to recognise it

TrID has a definition for a "CAN embroidery format": it starts with the bytes `AA FF` and has the text `SCOLOURSTITCH` somewhere. It doesn't name the program, so whether it means these files isn't certain.

## Versions and variants

None recorded. The help pages are for versions 10.0 and 10.1 of 6D Design Creator, and speak of `.can` files of 5D Design Creator as well.

## What opens it

| Program | What it does |
|---|---|
| 6D Design Creator (Windows) | reads and writes |
| [mySewnet Digitizing](https://softwarehelp.mysewnet.com/MSW/140/Digitizing/Topics/File_Formats.htm) (Windows) | takes in the outlines of 5D Design Creator, without the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [6D Embroidery: questions and answers](https://softwarehelp.mysewnet.com/FAQ/6d_embroidery_faq.html): what is saved where

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

6D or 5D Design Creator, part of 6D and 5D Embroidery. They were sold, and 6D needs its USB key. No copy was found. The [questions and answers](https://softwarehelp.mysewnet.com/FAQ/6d_embroidery_faq.html) name Windows XP, Vista, 7 and 8.1. The newer [mySewnet Digitizing](https://www.creativate.com/pages/get-software), now called CREATIVATE, only takes the outlines in.

## Related formats

- [mySewnet and 6D design outlines](../m/mysewnet-edo-embroidery.md): the outlines of the bigger program
- [VP3 embroidery](../v/vp3-embroidery.md): stitches from the same family of programs

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.can` is also an ending of [Canon Navigator Fax](../c/canon-navigator-fax.md), and of songs of the program Cantor.

## Sources

- Date: not found
- [mySewnet Digitizing: file formats](https://softwarehelp.mysewnet.com/MSW/140/Digitizing/Topics/File_Formats.htm)
- [6D Embroidery: questions and answers](https://softwarehelp.mysewnet.com/FAQ/6d_embroidery_faq.html)
- [TrID: definition for `.can`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28can%29%20%28application_octet-stream%29%20CAN%20embroidery%20format.yaml)
- [CREATIVATE: get the software](https://www.creativate.com/pages/get-software)
