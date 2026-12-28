---
id: game-texture-oav
name: "Game texture (OAV)"
also_known_as: []
kinds: ["raster"]
extensions: ["oav"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1999"
date_basis: "sourced limit: the magazine Full Throttle, volume 6 number 1 (February and March 1999), names the ending as a texture of Microsoft Flight Simulator"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# Game texture (OAV)

A texture of Microsoft Flight Simulator. The magazine [Full Throttle](https://archive.org/details/Full_Throttle_V6N1) of February and March 1999 names `.oav` among the endings of the textures of that game, next to `.r8`, `.pat`, `.txr` and `.0af` to `.10af`.

Konvertor, a converter for Windows, has a "Game texture" with the ending `.oav` in its list. It does not say which game is meant. That it is this one is likely, but not proven.

## How to recognise it

By the ending only. The file is plain picture data without a palette, by the magazine, so no signature is to be expected.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Konvertor (Windows, closed) | reads a "Game texture" with this ending, by its own list |
| EZTexture (Windows, closed) | shows and converts the textures of Flight Simulator, `.oav` among them, by a review of 2000 |
| Paint Shop Pro 5 (Windows, closed) | opens the textures as RAW, by the magazine of 1999 |

No program was run for this page.

## Documentation

- [Full Throttle, volume 6 number 1](https://archive.org/details/Full_Throttle_V6N1), "Working with MS Flight Simulator Textures" by Tim Dickens, 1999: how the textures are opened and changed in Paint Shop Pro 5
- [Full Throttle, volume 7 number 1](https://archive.org/details/full-throttle-v-7-n-1), 2000: tells of EZTexture
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [[flight-simulator-bitmap]]: the `.r8` textures of the same game

## Technical specification

By [the magazine](https://archive.org/details/Full_Throttle_V6N1) the textures are RAW bitmaps of 8 bits per pixel. Each pixel is a number in a palette of 256 colours. The palette is not in the file; it is a separate file of Flight Simulator. The magazine says this of the textures as a whole, not of `.oav` alone.

## Open questions and notes

- Searched for this name: archive.org (titles and full text), GitHub and the web. No sample was found

## Sources

- Date and description: [Full Throttle, volume 6 number 1](https://archive.org/details/Full_Throttle_V6N1)
- [Full Throttle, volume 7 number 1](https://archive.org/details/full-throttle-v-7-n-1)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
