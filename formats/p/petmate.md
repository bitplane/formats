---
id: petmate
name: "Petmate workspace and PET picture"
also_known_as: ["Petmate workspace"]
kinds: ["text or character art"]
extensions: ["petmate", "pet", "json"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Commodore 64"]
developers: ["Janne Hellsten"]
first_released: ">=2018"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Petmate workspace and PET picture

Petmate draws pictures made of the letters and signs of the Commodore 64. It keeps its work in `.petmate` files, which are JSON text, and can export single pictures as small binary `.pet` files.

## How to recognise it

- `.petmate`: a JSON object with the keys `version`, `screens`, `framebufs` and `customFonts`.
- `.pet`: no mark. The first two bytes are the width and the height, and the length is 5 + 2 × width × height; that is 2,005 bytes for a full screen of 40 × 25 signs. RECOIL doesn't accept that length.
- `.json`: a JSON object with `version`, `framebufs` and `charsets`; each picture has the lists `screencodes` and `colors`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| `.petmate`, before 2 | no character sets of the user's own | [Petmate](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/redux/workspace.ts) |
| `.petmate`, 2 | adds `customFonts` | as above |
| `.petmate`, 4 | written by Petmate 9, a changed copy of the program: can also have reference pictures (`guideImages`) and the state of the window (`framebufUIStates`) | [Petmate 9](https://github.com/wbochar/petmate9/blob/3ef0392626af7c66cdea4873779adaea42e219e9/src/utils/index.ts) |
| `.pet` | one picture, binary | [Petmate](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/pet.ts) |
| `.json` | export for other programs; its own version number is 1 | [Petmate](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/json.ts) |

## What opens it

| Program | What it does |
|---|---|
| Petmate | reads and writes `.petmate`; writes `.pet` and `.json` |
| Petmate 9 | the same; the program goes on from Petmate |
| PETSCII by ventti | reads `.petmate`, by its own source; writes a `.pet` with one difference, see the notes |
| GoDot | reads `.pet` pictures of 40 × 25 signs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Petmate: saving a workspace](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/index.ts): `saveWorkspace` and `customFontsToJson`
- [Petmate: loading a workspace](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/redux/workspace.ts): the fields of a picture and what is assumed when one is missing
- [Petmate: PET export](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/pet.ts): `savePET`
- [Petmate: JSON export](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/json.ts): `saveJSON`
- [Petmate 9: saving a workspace](https://github.com/wbochar/petmate9/blob/3ef0392626af7c66cdea4873779adaea42e219e9/src/utils/index.ts): what version 4 adds
- [PETSCII by ventti: Petmate loader](https://github.com/ventti/petscii/blob/2823dd81391ae641240034a89fef096dea8545dc/petmate.pde): a separate reader, with the layout in a comment at the top
- [GoDot: PETSCII loader](https://www.godot64.de/german/l_petscii.htm): the `.pet` layout in German

## Samples

None recorded yet.

## Original software

- [Petmate](https://nurpax.github.io/petmate/): the author's page, with the program for macOS, Windows and Linux

## Related formats

- [Marq's PETSCII editor picture](../m/marq-petscii-editor.md): the C text files that Petmate also reads and writes
- [C64 PETSCII Editor screen](../c/c64-petscii-editor.md): another `.pet`, with the layout of the computer's memory
- [C64 OS PETSCII picture (.pet)](../c/c64-os-petscii-image.md): another `.pet`, which starts with the letters `PET`

## Technical specification

**Workspace, `.petmate`**

JSON text without packing.

| Key | Meaning |
| --- | --- |
| `version` | number of the layout |
| `screens` | the numbers 0, 1, 2 and so on: the order of the pictures |
| `framebufs` | the pictures |
| `customFonts` | character sets, each under a short name of its own |

A picture has `width`, `height`, `backgroundColor`, `borderColor`, `charset`, `name` and `framebuf`. The last is a list of rows from top to bottom; a row is a list of cells from left to right, each with `code` and `color`. `code` is a screen code of the Commodore 64 (0–255), `color` one of its 16 colours. `charset` is `upper` (capitals and graphics), `lower` (small letters and capitals) or the short name of a set in `customFonts`. If it is missing, `upper` is meant.

A character set has a `name` and a `font` with two lists. `bits` has 2,048 numbers, 8 for each of the 256 characters: one byte per row of 8 pixels. `charOrder` has 256 numbers.

**Picture, `.pet`**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | width in characters |
| 1 | 1 | height in characters |
| 2 | 1 | colour of the border |
| 3 | 1 | colour of the background |
| 4 | 1 | character set: 0 for small letters and capitals, 1 for everything else |
| 5 | width × height | screen codes, row by row from the top |
| 5 + width × height | width × height | colours, in the same order |

There is no load address. A character set of the user's own isn't stored, and the byte at 4 is then 1.

**Export, `.json`**

The pictures have the same keys as in a workspace, but in place of `framebuf` there are two plain lists, `screencodes` and `colors`, row by row. `charsets` has the character sets that the pictures use, each with `name` and `bits`.

## Open questions and notes

- ventti's PETSCII also writes `.pet` files with this layout, but it puts 1 at offset 4 for small letters and 0 for capitals and graphics: the opposite of Petmate and of GoDot's description. Nothing in the file says which program wrote it.
- The use of `charOrder` was not followed up.
- No file from version 1 or 3 of the workspace layout has been described: the readers only ask whether the number is at least 2 or at least 4.

## Sources

- Date (a limit): [the repository of Petmate](https://github.com/nurpax/petmate) was started in 2018
- [Petmate: saving a workspace](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/index.ts)
- [Petmate: loading a workspace](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/redux/workspace.ts)
- [Petmate: PET export](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/pet.ts)
- [Petmate: JSON export](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/json.ts)
- [Petmate 9: saving a workspace](https://github.com/wbochar/petmate9/blob/3ef0392626af7c66cdea4873779adaea42e219e9/src/utils/index.ts)
- [PETSCII by ventti: Petmate loader](https://github.com/ventti/petscii/blob/2823dd81391ae641240034a89fef096dea8545dc/petmate.pde)
- [GoDot: PETSCII loader](https://www.godot64.de/german/l_petscii.htm)
