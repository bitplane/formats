---
id: doom-endoom-text-screen
name: "Doom ENDOOM text screen"
also_known_as: []
kinds: ["text or character art"]
extensions: ["lmp", "endstrf", "endtext", "loading"]
mime_types: []
platforms: ["DOS"]
developers: ["id Software"]
first_released: "1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["doomENDOOM"]
opened_by: "open tool"
status: researched
needs: []
---

# Doom ENDOOM text screen

The coloured text screen that the game Doom shows when it returns to DOS. It is a copy of a PC text screen, 80 by 25 characters in 16 colours, stored in the game's WAD file as the entry `ENDOOM`.

## How to recognise it

No signature. Exactly 4,000 bytes. Inside a WAD file the entry is called `ENDOOM`.

## Versions and variants

No versions are known. dexvert also lists the names `.endstrf`, `.endtext` and `.loading`.

## What opens it

| Program | What it does |
|---|---|
| endoom2ans | decodes the picture: turns the 80 by 25 text screen into ANSI art; a text screen, not a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Unofficial Doom Specs 1.666](https://www.gamers.org/dhs/helpdocs/dmsp1666.html), section 8-3
- [Doom Wiki: ENDOOM](https://doomwiki.org/wiki/ENDOOM) (address given by dexvert; the site refuses automated requests, so it was not opened)

## Samples

- [dexvert samples: doomENDOOM](https://sembiance.com/fileFormatSamples/image/doomENDOOM/)

## Original software

- Doom (1993), id Software. The game only reads it

## Related formats

- [Doom picture format / flat](../d/doom-picture-format-flat.md): the pictures in the same files

## Technical specification

4,000 bytes in the layout of PC text screen memory: 80 by 25 characters, two bytes each. One byte is the character and the other its colours. The unofficial specification puts the colour byte first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Doom_(1993_video_game)>
- [dexvert: `bin/endoom2ans.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/endoom2ans.js)
- [The Unofficial Doom Specs 1.666](https://www.gamers.org/dhs/helpdocs/dmsp1666.html)
