---
id: ugoira
name: "Ugoira"
also_known_as: []
kinds: ["animation"]
extensions: ["ugoira"]
mime_types: []
platforms: []
developers: ["Pixiv Inc."]
first_released: "<=2014"
date_basis: "sourced; the year in the address of a talk about it"
registry_ids:
  just_solve: "Ugoira"
  pronom: []
  wikidata: ["Q104203747"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "samples"]
---

# Ugoira

Short animations on Pixiv, a Japanese website for drawings. They are a set of [JPEG](../j/jpeg.md) or [PNG](../p/png.md) pictures that a script on the page shows one after another.

## How to recognise it

Pixiv sends a ZIP file. The extension `.ugoira` comes from programs that save the animations. Nothing in the pictures marks them as ugoira.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [zip_player](https://github.com/pixiv/zip_player) (JavaScript) | Pixiv's own player for web pages |
| [PixivUtil2](https://github.com/Nandaka/PixivUtil2) (Python) | saves from Pixiv, writes `.ugoira` files and converts to video with FFmpeg |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ugoku player](https://marcan.st/talks/2014_pixiv_ugoku_player/), a talk from 2014 about the design and the player
- [What is Ugoira?](https://www.pixiv.help/hc/en-us/articles/235584628-What-is-Ugoira-), Pixiv. The site does not allow automatic visits, so the link was not checked.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [APNG](../a/apng.md): animation in a single PNG file

## Technical specification

The pictures are in a ZIP file, without any packing by ZIP. A list in JSON gives the kind of picture, and for each its file name and how long it is shown:

`{file: "000001.jpg", delay: 40}`

The list is not in the ZIP file; Pixiv sends it with the web page. How PixivUtil2 stores it in a `.ugoira` file was not looked up.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ugoira), CC0
- Date: <https://marcan.st/talks/2014_pixiv_ugoku_player/>
- <https://github.com/pixiv/zip_player>
- <https://github.com/Nandaka/PixivUtil2>
