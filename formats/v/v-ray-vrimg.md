---
id: v-ray-vrimg
name: "V-Ray image (VRIMG)"
also_known_as: ["V-Ray raw image"]
kinds: ["raster"]
extensions: ["vrimg"]
mime_types: []
platforms: ["Windows"]
developers: ["Chaos Group"]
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
needs: ["date", "samples", "reverse engineering"]
---

# V-Ray image (VRIMG)

Pictures that V-Ray writes while it is still calculating them from a 3D scene, part by part. The file keeps full floating-point values, and all extra layers of the picture, which V-Ray calls render elements.

## How to recognise it

The sources don't say how the file starts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| V-Ray (closed) | its frame buffer writes the files |
| vrimg2exr, comes with V-Ray | turns a file into one or more OpenEXR files, with 16 or 32 bits for each value |

## Documentation

- [VRImg to OpenEXR converter](https://vmax-doc-next.vercel.app/VRImg_to_OpenEXR_Converter.html), from a copy of the manual of V-Ray Next for 3ds Max

## Samples

None recorded yet.

## Original software

[V-Ray for 3ds Max](https://www.chaos.com/vray/3ds-max), at the maker, can be tried for 30 days. It was not opened for this page.

## Related formats

- [OpenEXR](../o/openexr.md): what the maker's own tool turns it into
- [V-Ray material (VISMAT)](../v/v-ray-vismat.md): materials of the same program
- [Maxwell image (MXI)](../m/maxwell-mxi.md): the same kind of file from another program

## Technical specification

No description of the layout was found. With `-info`, vrimg2exr shows the facts about a file, but only for files of V-Ray 1.48 and later.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [VRImg to OpenEXR converter](https://vmax-doc-next.vercel.app/VRImg_to_OpenEXR_Converter.html)
