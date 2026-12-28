---
id: valve-bitmap-font
name: "Valve bitmap font"
also_known_as: ["VFNT"]
kinds: ["font", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Valve"]
first_released: "<=2010"
date_basis: "sourced limit: release of Alien Swarm, whose source code has the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "extension", "samples", "software that opens it"]
---

# Valve bitmap font

A ready-drawn bitmap font for games made with Valve's Source engine. The file has the place and spacing of each letter on a picture with all the letters.

## How to recognise it

The letters `VFNT` at the start, then the version number 3 as a 32-bit number.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The Source engine | uses the fonts in games; the source opened here has the structures, not the reader |

## Documentation

- [Source SDK 2013, `BitmapFontFile.h`](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/BitmapFontFile.h): the whole header and the entry of a letter, from Valve

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Valve Texture Format](../v/valve-texture-format.md): the pictures of the same engine

## Technical specification

After the mark and the version come seven 16-bit numbers: width and height of the page, the largest width and height of a letter, flags, height above the base line, and number of letters. A table of 256 bytes follows; the source calls it a translate table. The structures are packed without gaps.

The entry of a letter is seven 16-bit numbers, named `x`, `y`, `w`, `h`, `a`, `b` and `c`.

| Flag (hexadecimal) | Meaning |
|---|---|
| 1 | bold |
| 2 | italic |
| 4 | outlined |
| 8 | drop shadow |
| 10 | blurred |
| 20 | scan lines |
| 40 | smoothed edges |
| 80 | custom |

## Open questions and notes

- The source code for Alien Swarm, a game that Valve released on 19 July 2010, has the same version 3.
- Not checked: a list of file endings gives `.vbf` for the font of Alien Swarm.

## Sources

- [Alien Swarm source, `BitmapFontFile.h`](https://github.com/Source-SDK-Archives/source-sdk-alien-swarm/blob/2164391709e10eb990f668004f9325c707aceb50/public/BitmapFontFile.h)
- Date: <https://en.wikipedia.org/wiki/Alien_Swarm>
- [Source SDK 2013, `BitmapFontFile.h`](https://github.com/ValveSoftware/source-sdk-2013/blob/20709ee115380dea9bdab5da70243262d25ae1dd/src/public/BitmapFontFile.h)
