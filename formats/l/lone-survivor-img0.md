---
id: lone-survivor-img0
name: "IMG0 texture (Lone Survivor)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Superflat Games"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# IMG0 texture (Lone Survivor)

The pictures of the horror game Lone Survivor. The size of the picture comes after the pixels.

## How to recognise it

Begins with the text `IMG0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SuperflatGames/plugin_superflat_games/Images/Img.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Img.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SuperflatGames/plugin_superflat_games/Images/Img.cs): the only reader found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The file has two sections. Each begins with 12 bytes: a name of 4 letters, the size of the data, and zero. Numbers have 4 bytes, low byte first.

The data of the first section is the pixels, 4 bytes each: red, green, blue, alpha. They are row by row from the top. The data of the second one is width, height and two zeros.

## Open questions and notes

- To recognise a file, the reader wants it to be 47 bytes longer than the pixels. The parts above make only 40, so 7 bytes aren't explained.

## Sources

- Date: [Wikipedia, Lone Survivor](https://en.wikipedia.org/wiki/Lone_Survivor_%28video_game%29): the game came out in 2012
- [Kuriimu2, `Img.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SuperflatGames/plugin_superflat_games/Images/Img.cs)
