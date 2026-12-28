---
id: mimaki-mrl-1
name: "Mimaki MRL-1"
also_known_as: ["MRL", "MRL-I"]
kinds: ["raster"]
extensions: ["mrl"]
mime_types: []
platforms: ["Mimaki plotters"]
developers: ["Mimaki"]
first_released: "<=1998"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification", "documentation"]
---

# Mimaki MRL-1

The language in which large ink-jet plotters of the Japanese maker Mimaki take a picture. A file has four bits per pixel: one each for cyan, magenta, yellow and black.

## How to recognise it

No signature is described.

## Versions and variants

Only one form of MRL-1 is described: CMYK with 4 bits per pixel.

Later machines take newer languages of the same family. Mimaki's manuals name MRL-IIC for the JF2, and MRL-III for the JV400 and the JFX200, as far as the scans can be read. How they differ from MRL-1 is not said.

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy | writes it for Mimaki plotters, by Handmade Software |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Image Alchemy manual, version 1.11](http://tex.imm.uran.ru/alchemy.pdf): what the format can hold, page 186.
- Manuals of later machines, in Japanese: [Mimaki JF2](https://archive.org/details/manualzilla-id-6585705), [Mimaki JV400-130LX and 160LX](https://archive.org/details/manualzilla-id-6528538) and [Mimaki JFX200-2513](https://archive.org/details/manualzilla-id-6662940). They name the language, but don't describe the commands

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Artel MRL picture](../a/artel-mrl.md), another format with the ending `.mrl`.

## Technical specification

The manual says only that a pixel has one bit for each of the four inks, so the picture has to be made of dots before it is written. A plotter takes only a few resolutions, which differ from model to model, and the file has to be written for one of them.

The commands themselves aren't described.

## Open questions and notes

None recorded yet.

## Sources

- [Image Alchemy manual, version 1.11](http://tex.imm.uran.ru/alchemy.pdf)
- [Mimaki JF2](https://archive.org/details/manualzilla-id-6585705)
- [Mimaki JV400-130LX and 160LX](https://archive.org/details/manualzilla-id-6528538)
- [Mimaki JFX200-2513](https://archive.org/details/manualzilla-id-6662940)
