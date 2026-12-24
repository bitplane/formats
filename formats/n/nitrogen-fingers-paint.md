---
id: nitrogen-fingers-paint
name: "Nitrogen Fingers Paint"
also_known_as: ["NFP", "Paintutils image"]
kinds: ["raster"]
extensions: ["nfp"]
mime_types: ["image/paint"]
platforms: ["ComputerCraft"]
developers: []
first_released: "~2012"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nitrogen Fingers Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Nitrogen Fingers Paint

Small pictures written as text, for the computers inside ComputerCraft, an addition to the game Minecraft. Each letter or digit is one pixel. ComputerCraft's own program `paint` makes them.

## How to recognise it

A text file with the digits `0` to `9`, the small letters `a` to `f`, and spaces. There is no signature. The extension is `.nfp`.

## Versions and variants

None. The CraftOS standard describes it as version 1.0.0.

## What opens it

| Program | What it does |
|---|---|
| CC: Tweaked paintutils | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [COS 4: Paintutils image](https://github.com/oeed/CraftOS-Standards/blob/6821bc6019a9d306da08a33ecaf4759131c3e52b/standards/4-paint.md), CraftOS Standards
- [paintutils](https://tweaked.cc/module/paintutils.html), CC: Tweaked
- [colors](https://tweaked.cc/module/colors.html), CC: Tweaked: the colour table

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nitrogen Fingers Text](../n/nitrogen-fingers-text.md): the same idea with letters and two colours for each place

## Technical specification

Each character is a pixel and each line is a row. Lines may have different lengths. Any other character, mostly a space, is a see-through pixel.

| Code | Colour | Code | Colour |
|---|---|---|---|
| 0 | white | 8 | light grey |
| 1 | orange | 9 | cyan |
| 2 | magenta | a | purple |
| 3 | light blue | b | blue |
| 4 | yellow | c | brown |
| 5 | lime | d | green |
| 6 | pink | e | red |
| 7 | grey | f | black |

A pixel is drawn as one character of the screen, which is higher than it is wide (2:3).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nitrogen_Fingers_Paint), CC0
- <https://tweaked.cc/module/paintutils.html>
- <https://github.com/oeed/CraftOS-Standards/blob/6821bc6019a9d306da08a33ecaf4759131c3e52b/standards/4-paint.md>
