---
id: rollercoaster-tycoon-tp4
name: "RollerCoaster Tycoon TP4"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tp4"]
mime_types: []
platforms: ["Windows"]
developers: ["Chris Sawyer"]
first_released: "1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rollerCoasterTycoonPicture"]
opened_by: "nothing found"
status: researched
needs: ["reverse engineering"]
---

# RollerCoaster Tycoon TP4

Small pictures of rides from RollerCoaster Tycoon, a game from 1999 about building a theme park. They go with saved ride designs. Each has 254×200 pixels and 256 colours.

## How to recognise it

Begins with `90 01 92 02 94 03`. The file is 52,000 bytes long, and the extension is `.tp4`.

Names other tools give it: `RollerCoaster Tycoon Track Picture/screenshot`.

## Versions and variants

Only one is known. All files have the same header.

## What opens it

No open source reader was found. dexvert converts it with Paint.NET, a program for Windows.

## Documentation

- [TP4 file format](https://tid.rctspace.com/TP4.html), RCT TID: the full layout, worked out by players

## Samples

- [dexvert samples: rollerCoasterTycoonPicture](https://sembiance.com/fileFormatSamples/image/rollerCoasterTycoonPicture/)

## Original software

- RollerCoaster Tycoon 2, for Windows: no copy was found by title on archive.org except [this item](https://archive.org/details/rollercoastertycoon2rerelease). Which of the games write the file was not checked.

## Related formats

None recorded yet.

## Technical specification

| Part | Size | What is there |
|---|---|---|
| header | 400 bytes | always the same; it says nothing about the picture |
| 200 rows | 258 bytes each | `7F 00`, 127 pixels, `FF 7F`, 127 pixels |

A pixel is one byte, a number in the game's palette. The palette is not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/RollerCoaster_Tycoon_(video_game)>
- [dexvert: `src/format/image/rollerCoasterTycoonPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rollerCoasterTycoonPicture.js)
- <https://tid.rctspace.com/TP4.html>
- <https://archive.org/details/rollercoastertycoon2rerelease>
