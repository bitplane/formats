---
id: hires-bitmap
name: "Hires-Bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["hbm", "hir", "hpi", "gih", "fgs"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Hires-Bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["c64HiRes"]
opened_by: "open tool"
status: researched
needs: []
---

# Hires-Bitmap

Hires-Bitmap is a graphics format for the Commodore 64.

`.fgs` files are created by Fun Graphics Machine.

`.gih` files are created by Gigapaint.

## How to recognise it

Files are exactly 8,002 bytes long. RECOIL also accepts files of 8,194 bytes with other extensions.

Names other tools give it: `C64 Hires bitmap`, `Hires C64 :hir:`, `Fun Graphics Machine Hires :fgs:`, `GigaPaint Hi-res :gih:`.

## Versions and variants

| Extension | Program | Source |
|---|---|---|
| `.fgs` | Fun Graphics Machine | ArchiveTeam wiki |
| `.gih` | Gigapaint | ArchiveTeam wiki |
| `.hbm`, `.hir`, `.hpi` | not known | |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: c64HiRes](https://sembiance.com/fileFormatSamples/image/c64HiRes/)

## Original software

Fun Graphics Machine 8, Commodore 64, for `.fgs`, is on the disk magazine Loadstar, issue 182. Which side holds it is not known:

- [Loadstar 182, side A](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_A)
- [Loadstar 182, side B](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_B)
- [Loadstar 182, side C](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_C)
- [Loadstar 182, side D](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_D)
- [Loadstar 182, side F](https://archive.org/details/Loadstar_Issue_182_199x_Softdisk_Side_F)

GigaPaint was not found: archive.org has only a book on it (on 28 December 2026).

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two bytes of load address and 8,000 bytes of pixels, one bit each. The colours are not in the file. RECOIL uses black and white.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Hires-Bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hires-Bitmap), CC0
- [dexvert: `src/format/image/c64HiRes.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/c64HiRes.js)
- [recoil: `recoil.fu` line 10699](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10699)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 193
