---
id: x-cad
name: "X-CAD (Amiga)"
also_known_as: []
kinds: ["vector"]
extensions: ["xdr", "sym", "sft"]
mime_types: []
platforms: ["Amiga"]
developers: ["Cadvision International"]
first_released: "<=1988"
date_basis: "sourced limit: sold in a magazine of December 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# X-CAD (Amiga)

A technical drawing from X-CAD, a drawing program for the Amiga. Shops sold it by December 1988.

## How to recognise it

| File | Start |
|---|---|
| symbols, `.sym` | `ACSY` |
| fonts, `.sft` | `ACSF` |
| screen menus | `ACSM` |

From TrID. The start of a drawing (`.xdr`) was not found.

Names other tools give it: `X-CAD Drawing`.

## Versions and variants

The program was sold in versions called Designer, Professional, 2000 and 3000. A description of the database format covers versions 1.3 and 1.4.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| X-CAD (Amiga, closed) | original program |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [X-CAD Database format](https://discmaster.textfiles.com/view/6987/CAM_CD_1.iso/files/213b.lha/XCad_DBase_Format/XCAD_DBFORMAT): the program's drawing file, for versions 1.3 and 1.4 (not checked)

## Samples

- [dexvert samples: xCADDrawing](https://sembiance.com/fileFormatSamples/image/xCADDrawing/)
- 11 on DiscMaster

## Original software

By Cadvision International. Neither copy has been tried yet.

- [X-CAD Designer 1.0](https://archive.org/details/X-CAD_Designer_v1.0_1989_Cadvision) (1989), one disk
- [X-CAD Professional](https://archive.org/details/x-cad-pro) (1990), which the item says includes the manual and two disks

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

- The site with the description of the format does not allow automated readers, so the description was not read for this page.

## Sources

- Date: <https://archive.org/stream/Ahoys_AmigaUser_Issue_4_1988-12_Ion_International_US/Ahoys_AmigaUser_Issue_4_1988-12_Ion_International_US_djvu.txt>
- <https://discmaster.textfiles.com/view/13174/globalamigaexperience.iso/graphic/cad/xcad3000/info>
- [dexvert: `src/format/image/xCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xCADDrawing.js)
- <https://discmaster.textfiles.com/view/6987/CAM_CD_1.iso/files/213b.lha/XCad_DBase_Format/XCAD_DBFORMAT>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- Maker and copies: [archive.org: X-CAD Pro](https://archive.org/details/x-cad-pro)
