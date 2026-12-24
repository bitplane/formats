---
id: pageflipper-plus-fx
name: "PageFlipper Plus F/X"
also_known_as: ["PFX"]
kinds: ["animation"]
extensions: ["pfx"]
mime_types: []
platforms: ["Amiga"]
developers: ["Mindware"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# PageFlipper Plus F/X

Animations, effects and scripts from PageFlipper Plus F/X, an animation program for the Amiga. The script is plain text. The other two kinds hold the same commands as four-letter codes.

## How to recognise it

TrID's definitions give these first bytes:

| Kind | First bytes | Made from |
|---|---|---|
| animation, `.pfx` | `FF FF FF 0A` and then `RCHG` | 6 files |
| effect | `FF FF FF 0A` and then `ALGO` | 80 files |
| script | `INIT(` and a line feed | 6 files |

XAnim also knows the animation by `RCHG` at offset 4.

## Versions and variants

See the table above.

## What opens it

PageFlipper Plus F/X itself makes and plays the files. [XAnim](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/docs/Formats.doc) (Unix) lists the animations, but says that the reader is switched off for a time, and its source has only the test for the first bytes.

## Documentation

- [XAnim: list of formats](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/docs/Formats.doc)
- [XAnim: `xa_formats.c`](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/xa_formats.c), the test for the first bytes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

No layout was found. TrID's definitions list the codes that its files have in common: `INIT`, `GLOC`, `BITP`, `GLOV`, `DURA`, `FILE`, `FRAM`, `PALL`, `PARM`, `RCHG`, `STMT`, `REPE` and `COUN`. In a script the same words stand in capitals with a bracket behind them, such as `FRAM(`.

## Open questions and notes

- The maker's name comes from TrID.
- Searched XAnim's source on GitHub and the web by the name of the program and by the codes. A version of XAnim with the reader was not found.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [XAnim: list of formats](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/docs/Formats.doc)
- [XAnim: `xa_formats.c`](https://github.com/MaddTheSane/xanim/blob/61c384aed9349a6e4677f21f0d8862ae8cde70e9/xa_formats.c)
