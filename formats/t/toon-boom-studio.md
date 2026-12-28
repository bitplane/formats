---
id: toon-boom-studio
name: "Toon Boom Studio"
also_known_as: []
kinds: ["vector"]
extensions: ["tbd", "tbp"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Toon Boom Animation"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["toonBoomStudioDrawing"]
opened_by: "unproven decoder only"
status: researched
needs: ["reverse engineering"]
---

# Toon Boom Studio

A drawing or a whole project from Toon Boom Studio, an animation program for home users. It was sold from 2001 to 2015.

## How to recognise it

The text `ToonBoomTechnologiesInc` at the start, then the version as two digits at 25.

Names other tools give it: `Toon Boom Studio Drawing`, `Toon Boom Studio animation`.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.tbd` | one drawing |
| `.tbp` | a project, which points to drawings in other files |

The dexvert notes know the versions 25, 27, 30, 31 and 51.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: drawing versions 25, 27, 30, 31 and 51; its notes say several fields are unresolved and that likeness to the original is unverified |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dexvert: notes on the format](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/toonBoomStudioDrawing/toonBoomStudioAnimation.txt), AI-written and incomplete by their own account

## Samples

- [dexvert samples: toonBoomStudioDrawing](https://sembiance.com/fileFormatSamples/image/toonBoomStudioDrawing/)

## Original software

- [Toon Boom Studio 8.1](https://archive.org/details/toonboomstudio8) (2013) for Windows, on archive.org

## Related formats

The company's later programs use `.tvg` drawings, which start with `OTVGfull` (from TrID). They are not the same as [TinyVG](../t/tinyvg.md).

## Technical specification

This comes only from the AI-written notes in dexvert. Low byte first. After the signature comes a number: 0 for a project, 1 for a drawing. The drawing is a list of records without packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Toon_Boom_Animation>
- [dexvert: `bin/vibe2svg/toonBoomStudioDrawing/toonBoomStudioAnimation.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/toonBoomStudioDrawing/toonBoomStudioAnimation.txt)
- <https://archive.org/details/toonboomstudio8>
- [dexvert: notes on the format](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/toonBoomStudioDrawing/toonBoomStudioAnimation.txt)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
