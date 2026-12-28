---
id: chinon-es-1000-camera
name: "Chinon ES-1000 camera (CMT)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["cmt"]
mime_types: []
platforms: []
developers: ["Chinon"]
first_released: "<=1996"
date_basis: "sourced limit: a magazine of April 1996 shows the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples"]
---

# Chinon ES-1000 camera (CMT)

Pictures from the Chinon ES-1000, a digital camera.

## How to recognise it

The files start with `COMET` and are 125,056 bytes long, going by PNGCrushCS.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; ported from cmttoppm.c by YOSHIDA Hideki, with XnView's arithmetic; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Kodak DC20 and DC25](../k/kodak-dc25.md): the DC20 is the same camera under another name

## Technical specification

From PNGCrushCS, which follows `cmttoppm.c` by YOSHIDA Hideki. That program was not found, so this is the only source. A file header of 128 bytes and a camera header of 512 bytes come first. Then come 243 lines with 512 values of the sensor, one byte each. The finished picture has 500 × 241 pixels.

## Open questions and notes

- The layout has one source only, and that is a port of a program that could not be found.
- A Linux guide says that the camera has the same hardware, protocol and picture format as the Kodak DC20.
- The program JCAM could read the camera, says the same guide.

## Sources

- Date: [Popular Science, index for 1996](https://archive.org/details/sim_popular-science_1996_248-249_index), which names the camera for the issue of April
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ChinonEs1000`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ChinonEs1000)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 90
- [Linux Hardware Compatibility HOWTO](https://archive.org/details/manualzz-id-770425)
