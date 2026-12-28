---
id: kofax-group-4
name: "Kofax Group 4"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["kfx"]
mime_types: []
platforms: []
developers: ["Kofax"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: "Kofax Group 4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kofaxGroup4"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering", "documentation"]
---

# Kofax Group 4

A file for scanned or faxed pages from Kofax. The name says that the page is packed with Group 4 fax compression.

## How to recognise it

Files begin with `.KFh` (bytes `2E 4B 46 68`).

Names other tools give it: `Kofax Group 4 bitmap`, `Kofax Group 4 :kfx:`.

## Versions and variants

None recorded yet.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| HiJaak Express (Windows) | converts it, according to dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: kofaxGroup4](https://sembiance.com/fileFormatSamples/image/kofaxGroup4/)
- The two files there: [0.OD4](https://sembiance.com/fileFormatSamples/image/kofaxGroup4/0.OD4) (1,286 bytes) and [CHARS.IMG](https://sembiance.com/fileFormatSamples/image/kofaxGroup4/CHARS.IMG) (41,698 bytes). None with the ending `.kfx` was found

## Original software

None recorded yet.

## Related formats

- [KFX, Atari graphics format](../k/kfx-atari-graphics-format.md): same extension, unrelated

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a reader called KofaxKfx, but it says it reads a bitmap without a header that RECOIL draws. That is the Atari format, not this one.
- Beyond the signature, no description was found in TrID, the ArchiveTeam wiki, deark, dexvert or PNGCrushCS.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kofax_Group_4), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 244
- [dexvert: `src/format/image/kofaxGroup4.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kofaxGroup4.js)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/KofaxKfx`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/KofaxKfx)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
