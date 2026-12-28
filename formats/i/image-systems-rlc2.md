---
id: image-systems-rlc2
name: "Image Systems RLC2"
also_known_as: ["Image Systems Group 4", "Image Systems Gray Scale"]
kinds: ["fax or scanned page"]
extensions: ["rlc", "ig4", "igs"]
mime_types: []
platforms: ["Windows", "HP-UX"]
developers: ["Image Systems Technology"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Image Systems RLC2

A format for scanned drawings: run-length coded black and white pixels with extra information. It comes from CAD Overlay, a program that shows scans behind the drawing in AutoCAD. Image Systems Technology of Troy, New York, made it; later it belonged to Softdesk and then to Autodesk. AutoCAD Raster Design reads it, and XnView lists it as "Image Systems" RLC2. The layout of the header is not known.

## How to recognise it

Extension `.rlc`. No signature was found.

## Versions and variants

Autodesk's manual for AutoCAD Raster Design 2012 names three files with "IST headers":

| Name | What it holds |
|---|---|
| RLC2 | run-length coded black and white pixels, the same as RLC1 with a header; RLC1 has no header |
| IG4 | Group 4 fax data with a header |
| IGS | "Image Systems Gray Scale" |

It also says that RLC, IG4 and IGS files can keep the place, the angle and the scale of the picture in a drawing. The header itself is not described.

The manual of Océ Scan puts it another way: RLC2 is like RLC "but contains additional information at the end of the file", and an IG4 file holds strips of Group 4 data.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| [AutoCAD Raster Design](https://download.autodesk.com/us/support/files/autocad_raster_design_2012_user_s_guide.pdf) | has RLC1, RLC2, IG4 and IGS among its formats (closed) |

## Documentation

- [AutoCAD Raster Design 2012 user's guide](https://download.autodesk.com/us/support/files/autocad_raster_design_2012_user_s_guide.pdf), glossary and the table of formats: names only, no layout
- [Océ Scan user manual](https://archive.org/details/manualzilla-id-5707682), 2006, page 127: one line each on Rlc, Rlc2 and Ig4
- [Wikipedia: CAD Overlay](https://en.wikipedia.org/wiki/CAD_Overlay): the makers and the years

## Samples

None recorded yet.

## Original software

- [CAD Overlay 2002](https://archive.org/details/acadcadov2002), Autodesk, June 2001; Windows; needs AutoCAD
- [CAD Overlay for AutoCAD Release 14](https://archive.org/details/acadr14cadovde), Autodesk, 1998, in German; Windows
- CAD Overlay ESP and CAD Overlay GS, by Image Systems Technology, before 1995. ESP was also moved to HP-UX, says [HP-UX/USR of September 1993](https://archive.org/details/HPUX-USR_Vol._01_No._04_Sep_1993). No copy was found

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 207
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Rlc2`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Rlc2)
- [AutoCAD Raster Design 2012 user's guide](https://download.autodesk.com/us/support/files/autocad_raster_design_2012_user_s_guide.pdf)
- [Océ Scan user manual](https://archive.org/details/manualzilla-id-5707682), 2006
