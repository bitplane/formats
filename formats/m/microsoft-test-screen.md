---
id: microsoft-test-screen
name: "Microsoft Test screen file"
also_known_as: ["SCN", "WTS"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["scn", "wts"]
mime_types: []
platforms: ["Windows", "OS/2"]
developers: ["Microsoft"]
first_released: "<=1991"
date_basis: "sourced limit: Microsoft Test 1.0 Beta"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Microsoft Test screen file

Pictures of the screen, kept by Microsoft Test, a tool that tries out Windows programs. It takes a picture of a part of the screen and later compares it with a new one, to see whether anything has changed. One file can hold many pictures.

## How to recognise it

The file starts with 54 53 66 E0 01 00 00 00, by TrID's list. The first two bytes are the letters `TS`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Microsoft Test (Windows, closed) | takes the pictures, shows and compares them, and can save one as a [BMP](../b/bmp.md) file or copy it to the clipboard |

## Documentation

No description was found. The help file `TESTSCRN.HLP` of the program tells what is kept, but not how.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/scn-mt.trid.xml), from 3 files
- [Microsoft Test 1.0 Beta](https://archive.org/details/mstst-1.0-beta), with that help file

## Samples

None recorded yet.

## Original software

- [Microsoft Test 1.0 Beta](https://archive.org/details/mstst-1.0-beta) (November 1991) at the Internet Archive

Its help file was opened for this page. The program was not run.

## Related formats

None known.

## Technical specification

By the help file:

- Pictures are known by number. They can be put at the end, put in between, replaced or taken out
- With each picture the file keeps its place on the screen
- The file also knows the version of the part of the program that wrote it, the system (1 for Windows, 2 for the Presentation Manager of OS/2) and the video mode
- The program shows at most 100 pictures of a file at one time

The help uses `.WTS` and `.BSE` for the names of its examples.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Microsoft Test 1.0 Beta](https://archive.org/details/mstst-1.0-beta), dated 18 November 1991
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/scn-mt.trid.xml)
