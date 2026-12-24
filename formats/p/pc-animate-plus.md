---
id: pc-animate-plus
name: "PC Animate Plus"
also_known_as: []
kinds: ["animation"]
extensions: ["ani", "ffx"]
mime_types: []
platforms: ["DOS"]
developers: ["Presidio Software"]
first_released: "1992"
date_basis: "sourced limit: the year of version 2.0 of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# PC Animate Plus

Animations from PC Animate Plus, a paint and animation program for DOS with 256 colours and Sound Blaster sound. The program can also take over Autodesk FLI animations.

## How to recognise it

TrID's definitions give these bytes, each from 3 or 4 files:

| Ending | Kind | Bytes |
|---|---|---|
| `.ani` | animation | `AN` at the start, `01 00` at offset 10 |
| `.ffx` | Frame F/X | `46 58 7C 00` at the start (`FX`, a bar, a zero) |

The animated pointers of Windows also end in `.ani`, but begin with `RIFF`.

## Versions and variants

None recorded.

## What opens it

PC Animate Plus itself. No other program was found that opens the files.

## Documentation

- [WinWorld: PC Animate Plus](https://winworldpc.com/product/pc-animate-plus), a description of the program

## Samples

None recorded yet.

## Original software

- [WinWorld: PC Animate Plus 2.0](https://winworldpc.com/product/pc-animate-plus)

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the program can load these

## Technical specification

No layout was found.

## Open questions and notes

- Searched the web and GitHub by the name of the program and of its maker.

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [WinWorld: PC Animate Plus](https://winworldpc.com/product/pc-animate-plus)
