---
id: storyboard-text-maker
name: "Storyboard text maker"
also_known_as: []
kinds: ["text or character art"]
extensions: ["txm", "pic"]
mime_types: []
platforms: ["DOS"]
developers: ["IBM"]
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ibmStoryboardDocument"]
opened_by: "AI-written decoder only"
status: researched
needs: ["date"]
---

# Storyboard text maker

A text screen from the Text Maker part of IBM Storyboard, a program for making presentations under DOS.

## How to recognise it

Files start with `EP_CAP` and a zero byte (`45 50 5F 43 41 50 00`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| vibeExtract | AI-written; reads one text screen of 80x25 characters |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

deark reads the [same old kind of file](../s/storyboard-pic-cap.md) under the extensions `.pic` and `.cap`.

## Documentation

- [Notes on the layout](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt): AI-written, worked out from sample files
- [deark: `storyboard.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/storyboard.c): reads the same kind

## Samples

- [dexvert samples: ibmStoryboardDocument](https://sembiance.com/fileFormatSamples/image/ibmStoryboardDocument/)

## Original software

- IBM Storyboard Plus, and Storyboard Live 1.0 and 2.0; DOS; full program
- Where: IBM Storyboard Plus is on WinWorld
- Best starting point available: a program that writes it

## Related formats

- [Storyboard PIC/CAP](../s/storyboard-pic-cap.md): the same layout, for pictures too

## Technical specification

80x25 characters. All the letters come first and then all the colours, packed as on the [Storyboard PIC/CAP](../s/storyboard-pic-cap.md) page. The size of the packed data is at 15.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt)
- <https://winworldpc.com/product/ibm-storyboard/plus-1x>
- [deark: `modules/storyboard.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/storyboard.c)
- [dexvert: notes on Storyboard Text Maker](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt) (AI-written)
