---
id: x-cad
name: "X-CAD (Amiga)"
also_known_as: []
kinds: ["vector"]
extensions: ["xdr", "sym", "sft", "ptf"]
mime_types: []
platforms: ["Amiga"]
developers: ["Cadvision International", "Digital Multimedia"]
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
needs: ["reverse engineering"]
---

# X-CAD (Amiga)

Technical drawings from X-CAD, a drawing program for the Amiga. Shops sold it by December 1988. It has two parts, one for flat drawings and one for 3D models, and each has its own kind of file.

## How to recognise it

| File | Start |
|---|---|
| flat drawing, `.xdr` | `ACDR` |
| 3D model, no extension | `CMAP`, then `00 00 00 30`, 48 bytes, and `UNIT` |
| symbols, `.sym` | `ACSY` |
| fonts, `.sft` | `ACSF` |
| font of X-CAD 2000 | `ACXF` |
| screen menus | `ACSM` |

The rows for symbols, `.sft` fonts and menus are from TrID. The others were seen in files that came with X-CAD 2000. There is only one 3D model among them.

Names other tools give it: `X-CAD Drawing`.

## Versions and variants

The program was sold in versions called Designer, Professional, 2000 and 3000. X-CAD 2000 and 3000 have the 3D part. A drawing made in one opens in the other.

A description of the format of flat drawings covers versions 1.3 and 1.4 and X-SKETCH. It also fits a drawing that came with X-CAD 2000.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| X-CAD (Amiga, closed) | original program |
| dexvert | identifies only |

The line on dexvert comes from its own source.

X-CAD was sold with a dongle, a part that plugs into the computer. Without it the program does not save. In the copy that CU Amiga gave away, this check is switched off.

## Documentation

- [X-CAD Database format](https://discmaster.textfiles.com/view/6987/CAM_CD_1.iso/files/213b.lha/XCad_DBase_Format/XCAD_DBFORMAT): flat drawings, with every kind of object, and an example in C. 1,890 lines. It does not say who wrote it

## Samples

- [dexvert samples: xCADDrawing](https://sembiance.com/fileFormatSamples/image/xCADDrawing/)
- 31 `.xdr` files that DiscMaster takes for X-CAD drawings. It has the same drawing on more than one disc
- `OXFORD-2000`, a 3D model, with X-CAD 2000 below

## Original software

- X-CAD 2000 3.1, both parts, given away on cover disk 144 of CU Amiga, November 1996. The same program is on the magazine's [Super CD-ROM 6](https://discmaster.textfiles.com/browse/1105/CU%20Amiga%20Magazine%27s%20Super%20CD-ROM%2006%20(1996)(EMAP%20Images)(GB)(Track%201%20of%204)%5B!%5D%5Bissue%201997-01%5D.iso/cucd/magazine/installxcad)
- X-CAD Designer, the older program with only the flat part, given away on [cover disk 96 of CU Amiga](https://discmaster.textfiles.com/browse/29176/CU%20Amiga%20Cover%20Disks%20(ADFs%20Raw%20with%20TIFF%20Disk%20Scans).rar/56%20CU%20Amiga%20December%201994/CU%20Amiga%20Disk%2096%20December%201994.adf), December 1994 (not opened)
- [X-CAD 3000](https://discmaster.textfiles.com/browse/13174/globalamigaexperience.iso/graphic/cad/xcad3000), a demo that cannot save or plot
- On archive.org, not opened: [X-CAD Designer 1.0](https://archive.org/details/X-CAD_Designer_v1.0_1989_Cadvision) (1989), and [X-CAD Professional](https://archive.org/details/x-cad-pro) (1990), which is said to include the manual. Both name Cadvision as the maker

## Related formats

None known.

## Technical specification

Not written here yet. For flat drawings, use the description above.

It was checked with a small reader on `OXFORD-MODEL.xdr`, which came with X-CAD 2000. All 2,781 objects were read, and the last one ends at the end of the file. The lines make a clean picture of a building. The drawing has no text, curves or fills, so those were not checked. The file also holds a ready-made list of strokes for each object, so text can probably be drawn without the font.

The 3D model has a different layout. It was only looked at.

## Open questions and notes

- The layout of the 3D models is not known. X-CAD's own files call them drawings too.
- The program was not run for this page.

## Sources

- Cover disks: CU Amiga [58](https://archive.org/details/cuamiga-magazine-058), December 1994, and [81](https://archive.org/details/cuamiga-magazine-081), November 1996
- Parts, versions and the demo: the `info` file of X-CAD 3000 below, 1995
- The dongle: `pmods/savedraw.ld` in both programs. They differ in 5 bytes, 3 of which switch off the check
- Date: <https://archive.org/stream/Ahoys_AmigaUser_Issue_4_1988-12_Ion_International_US/Ahoys_AmigaUser_Issue_4_1988-12_Ion_International_US_djvu.txt>
- <https://discmaster.textfiles.com/view/13174/globalamigaexperience.iso/graphic/cad/xcad3000/info>
- [dexvert: `src/format/image/xCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xCADDrawing.js)
- <https://discmaster.textfiles.com/view/6987/CAM_CD_1.iso/files/213b.lha/XCad_DBase_Format/XCAD_DBFORMAT>
- Cadvision International: [archive.org: X-CAD Pro](https://archive.org/details/x-cad-pro), read 2026-12-24
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
