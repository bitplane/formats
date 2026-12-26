---
id: curtain-call-picture
name: "Curtain Call picture and script"
also_known_as: ["CCC", "ZSC"]
kinds: ["raster", "animation"]
extensions: ["ccc", "zsc"]
mime_types: []
platforms: ["Windows"]
developers: ["Zuma Group"]
first_released: "<=1991"
date_basis: "sourced limit: version 1.01"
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

# Curtain Call picture and script

Files of Curtain Call, a program for Windows 3.0 that puts pictures, sound and music together into a show. It has a paint program of its own, and scripts that run the show.

## How to recognise it

| Ending | What it is | Start |
|---|---|---|
| `.ccc` | picture | not known. The ending comes from a list of endings |
| `.zsc` | script | `FRAM`, and five zero bytes at offset 5, by TrID's list |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Curtain Call (Windows, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the script](https://mark0.net/soft-trid-deflist-z.html), `zsc-cc.trid.xml` in its pack of definitions, from 5 files
- [WinWorld](https://winworldpc.com/product/curtain-call): what the program is

## Samples

None recorded yet.

## Original software

- [Curtain Call 1.01](https://winworldpc.com/product/curtain-call) (1991) at WinWorld

It was not opened for this page.

## Related formats

None known.

## Technical specification

In the five scripts that TrID saw stand the words `OBJTC`, `SCRNC` and `CLIP`. Nothing is known about the picture.

## Open questions and notes

- Whether the `.ccc` file is a picture of the paint program

## Sources

- Date: [WinWorld](https://winworldpc.com/product/curtain-call), which dates version 1.01 to 1991
- [TrID's definition of the script](https://mark0.net/soft-trid-deflist-z.html), `zsc-cc.trid.xml` in its pack of definitions
