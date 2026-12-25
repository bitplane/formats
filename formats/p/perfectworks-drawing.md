---
id: perfectworks-drawing
name: "PerfectWorks drawing"
also_known_as: ["Novell PerfectWorks Draw"]
kinds: ["vector"]
extensions: ["wpw"]
mime_types: []
platforms: ["Windows"]
developers: ["WordPerfect Corporation", "Novell"]
first_released: "<=1995"
date_basis: "version 2.1 is from 1995, WinWorld"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "documentation", "samples", "second reader"]
---

# PerfectWorks drawing

Drawings of PerfectWorks, a Windows program with word processor, spreadsheet, database and drawing in one. It was called WordPerfect Works before, and was later sold as Arkose Works for a short time.

## How to recognise it

According to TrID the file starts with `FF 57 50 43 10 00 00 00 25 0D`: `FF`, the letters `WPC`, and at byte 9 the kind of document. All parts of the program use the ending `wpw`.

## Versions and variants

| Byte 9 | Document |
|---|---|
| `0A` | word processor |
| `0B` | spreadsheet |
| `0C` | database |
| `0D` | drawing |
| `0E` | bitmap |

## What opens it

| Program | What it does |
|---|---|
| [Oracle Outside In](https://docs.oracle.com/en/middleware/standalone/outsidein/oit-supported-fileformats/vector_image_formats.html) | a commercial library. Its list of vector formats has "Novell PerfectWorks Draw", version 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the drawing was found.

## Samples

None recorded yet.

## Original software

PerfectWorks 2.1, a program for 16-bit Windows.

## Related formats

None known.

## Technical specification

Only the first ten bytes above are known. `FF`, `WPC` is also the start of [WordPerfect Graphics](../w/wordperfect-graphics.md) files. Whether the drawing inside is like those was not found.

## Open questions and notes

- The Macintosh program with the name WordPerfect Works is another one, see [BeagleWorks / WordPerfect Works drawing and painting](../b/beagleworks-wordperfect-works-drawing-and-painting.md)

## Sources

- History and date: [WinWorld](https://winworldpc.com/product/perfectworks/2x)
