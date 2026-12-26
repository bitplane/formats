---
id: greetings-workshop-project
name: "Microsoft Greetings Workshop project"
also_known_as: ["GWP"]
kinds: ["document, catalogue or container"]
extensions: ["gwp"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1997"
date_basis: "sourced limit: the date of version 2.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering", "samples"]
---

# Microsoft Greetings Workshop project

Cards, posters and other printed matter made with Microsoft Greetings Workshop, a program for the home.

## How to recognise it

The one file that was found is a Microsoft Compound File. It has a stream `CONTENTS`, which starts with `CHNKINK` and a space. The ending is `.gwp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Microsoft Greetings Workshop (Windows, closed) | the program itself |

## Documentation

No description was found.

## Samples

One file, `TEST1.GWP` in the folder `PSS`, is on the CD below.

## Original software

- [Microsoft Greetings Workshop 2.0](https://archive.org/details/microsoft-greetings-workshop-2.0) (1997) at the Internet Archive

Some data files of the CD were opened for this page. The program was not run.

## Related formats

None known.

## Technical specification

The layout isn't described anywhere that was found. In the one sample the container has the stream `CONTENTS` for the document itself and folders `Object 1` and so on for its pictures, with a stream `UPicOleObjData` in each.

The CD also has previews of its designs with the ending `.thm`. They start with the width and the height, four bytes each with the low byte first; both are 152 in the four files that were opened. The pixels that follow are packed.

## Open questions and notes

- The word `CHNKINK` at the start of `CONTENTS` may help to find a relative: the same word may stand in documents of other Microsoft programs. This wasn't looked at
- How the previews are packed

## Sources

- Date: [Microsoft Greetings Workshop 2.0](https://archive.org/details/microsoft-greetings-workshop-2.0)
- [Microsoft Greetings Workshop 2.0](https://archive.org/details/microsoft-greetings-workshop-2.0), for the files
