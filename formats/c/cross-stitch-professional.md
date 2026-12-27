---
id: cross-stitch-professional
name: "Cross Stitch Professional pattern (XSP, XSM)"
also_known_as: ["XSPro", "XSP", "XSM"]
kinds: ["vector"]
extensions: ["xsp", "xsm"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["DP Software"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest description"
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

# Cross Stitch Professional pattern (XSP, XSM)

A cross stitch chart of the program Cross Stitch Professional by DP Software. The largest edition takes charts of up to 2000 × 2000 stitches and 220 colours.

## How to recognise it

The author of PinCushion found that an `.xsp` file of the Platinum version is a ZIP file with its first mark changed: the bytes `XSPPLAT` and a zero stand where a ZIP file has the start of its first entry. No other source for this was found.

## Versions and variants

| Ending | What is known |
|---|---|
| `.xsp` | the usual one |
| `.xsm` | Crosstela and Ursa Software list it beside `.xsp`. What sets it apart isn't said |
| `.xss` | a list of endings gives it for this program. No better source was found |

## What opens it

| Program | What it does |
|---|---|
| [Cross Stitch Professional](https://www.dpsoftware.com/xspro/features.html) (Windows, Mac) | reads and writes |
| [Crosstela](https://crosstela.com/handbook/formats/) (iPhone, iPad, Mac) | reads `.xsp` and `.xsm` |

Ursa Software, the maker of WinStitch and MacStitch, [offers to convert](https://sites.fastspring.com/ursasoftware/product/WinPrem) both for its customers.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PinCushion: notes on pattern files](https://github.com/ianfhunter/pincushion/blob/41be030e80487beef8272f1f66dc15632e943485/docs/ECOSYSTEM.md): one line. Some commits of this project are marked as written with an AI tool.

One search found no other layout and no open reader.

## Samples

None recorded yet. The demos below can open designs, but whether some come with them isn't said.

## Original software

[Demos of Cross Stitch Professional](https://www.dpsoftware.com/downloads), from the maker and without an account. They have no time limit, but can't save or export. They print designs that already exist.

- [Windows](https://www.dpsoftware.com/xspro/xsplatdemo.exe), one demo for all three editions (April 2025)
- Mac: the Plus edition, one demo for macOS 11 or later and one for 10.7 or later

None of them was run for this page.

## Related formats

- [Open Cross Stitch (OXS)](../o/open-cross-stitch.md): the Platinum version writes it
- [XSPro thread palette](../x/xspro-thread-palette.md): the lists of threads of the same program

## Technical specification

Little is known. By PinCushion's notes, the ZIP file has a member named `adesignfile.xsu`, and it is marked as locked with a password.

## Open questions and notes

- The chart is locked, so its layout can't be read without the program.

## Sources

- Date: <https://web.archive.org/web/20080626152437/http://www.myriacross.com:80/info-en.html> (copy of 26 June 2008, names `.xsm` motifs of versions 1.32 and 1.33; no date for `.xsp`)
- [DP Software: features](https://www.dpsoftware.com/xspro/features.html)
- [Crosstela: formats](https://crosstela.com/handbook/formats/)
- [PinCushion: notes on pattern files](https://github.com/ianfhunter/pincushion/blob/41be030e80487beef8272f1f66dc15632e943485/docs/ECOSYSTEM.md)
- [Ursa Software: conversion service](https://sites.fastspring.com/ursasoftware/product/WinPrem)
- [DP Software: demos](https://www.dpsoftware.com/downloads)
