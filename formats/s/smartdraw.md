---
id: smartdraw
name: "SmartDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["sdr", "sdt"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["smartDrawDrawing", "smartDrawTemplate"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# SmartDraw

No description yet.

## How to recognise it

Names other tools give it: `SmartDraw Drawing`, `SmartDraw document`, `SmartDraw template`, `SmartDraw 6 template :sdt:`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | partial: its list names only the .sdt template, not the .sdr drawing |
| smartDraw6 (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/SmartDraw>

## Samples

- [dexvert samples: smartDrawDrawing](https://sembiance.com/fileFormatSamples/image/smartDrawDrawing/)
- [dexvert samples: smartDrawTemplate](https://sembiance.com/fileFormatSamples/image/smartDrawTemplate/)
- 3 drawings and 3 templates local; both begin "SMARTDRW" followed by tagged blocks

## Original software

- SmartDraw 6; Windows 32-bit; not stated
- Where: SmartDraw is still sold; dexvert uses SmartDraw 6 on Windows 7
- Exports: SmartDraw itself exports PDF, PNG, JPG, VSDX
- Best starting point available: a program that writes it
- Remark: the copy named in dexvert's script

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/SmartDraw>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/)
- [dexvert: `src/format/image/smartDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/smartDrawDrawing.js)
- [dexvert](https://github.com/Sembiance/dexvert)
- <https://www.smartdraw.com/software/sdr.htm>
- <https://archive.org/details/twilight-dvd069>
