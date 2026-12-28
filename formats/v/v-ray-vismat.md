---
id: v-ray-vismat
name: "V-Ray material (VISMAT)"
also_known_as: ["VRMAT"]
kinds: ["texture"]
extensions: ["vismat", "vrmat", "vismatzip"]
mime_types: []
platforms: ["Windows"]
developers: ["ASGVIS", "Chaos"]
first_released: ">=2006"
date_basis: "sourced limit: ASGVIS planned its first V-Ray for Rhino for 14 January 2006"
registry_ids:
  just_solve: "V-Ray"
  pronom: ["fmt/1364"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# V-Ray material (VISMAT)

Materials for V-Ray, a program that makes pictures from 3D scenes. A file describes how a surface looks: its colours, mirroring, bumps and the pictures on it. It was first made by ASGVIS and now belongs to Chaos.

## How to recognise it

The first two bytes of older files are zero, and `00 01 00 00 00` stands at offset 3, as TrID gives it. Newer files are XML and start with `<vismat>`. The text `renderer="vray">` follows within the next 128 characters.

## Versions and variants

| Form | Contents |
|---|---|
| older `.vismat` | binary. V-Ray 1.49 was the last version to write it |
| newer `.vismat` | XML |
| `.vrmat` | XML too. The two can be exchanged |
| `.vismatzip` | ZIP archive with a `.vismat` file and its pictures |

## What opens it

| Program | What it does |
|---|---|
| V-Ray | versions for 3ds Max, Maya, Rhino and SketchUp write `.vrmat` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [V-Ray Material](https://pronom.nationalarchives.gov.uk/fmt/1364), PRONOM: the signature of the XML form
- [V-Ray](http://fileformats.archiveteam.org/wiki/V-Ray), Just Solve the File Format Problem
- [Material libraries](https://courses.washington.edu/arch481/1.Tapestry%20Reader/6.How%20To/2.Rhino%20+%20V-Ray/3.Textures/6.Libraries.html), University of Washington: how to save a `.vismat` file in Rhino. It holds only the paths of the pictures, not the pictures
- "VRayVRmatMtl", Chaos's manual of V-Ray 5 for 3ds Max
- [TrID's list](https://mark0.net/soft-trid-deflist-v.html)

## Samples

- [VISMAT material collection](https://web.archive.org/web/20120129224305/http://vray.com/free_vray_tools/vismat_material_collection/vismat_material_collection.zip) (ZIP, archived). It was not opened for this page

## Original software

- [V-Ray 3.40.03 for Rhino 5](https://archive.org/details/VRay3.40.03ForRhino5X64) for Windows, 64 bits. It was not opened for this page

## Related formats

None known.

## Technical specification

No layout was found, neither for the binary form nor for the elements of the XML form.

## Open questions and notes

None recorded yet.

## Sources

- Date: [V-Ray for Rhino 1.0](https://www.cgarchitect.com/features/articles/672a7a43-v-ray-for-rhino-1-0-0)
- [Material libraries](https://courses.washington.edu/arch481/1.Tapestry%20Reader/6.How%20To/2.Rhino%20+%20V-Ray/3.Textures/6.Libraries.html)
- [V-Ray Material](https://pronom.nationalarchives.gov.uk/fmt/1364)
- [V-Ray](http://fileformats.archiveteam.org/wiki/V-Ray)
- [TrID's list](https://mark0.net/soft-trid-deflist-v.html)
