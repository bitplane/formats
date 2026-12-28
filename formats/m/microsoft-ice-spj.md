---
id: microsoft-ice-spj
name: "Microsoft ICE stitch project"
also_known_as: ["SPJ", "Image Composite Editor project"]
kinds: ["document, catalogue or container"]
extensions: ["spj"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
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
needs: ["date", "specification"]
---

# Microsoft ICE stitch project

A project of Image Composite Editor (ICE), Microsoft Research's free program that joins photos into a panorama. It is XML text and has nothing to do with needlework. It holds the paths of the photos and how they fit together, not the photos themselves.

## How to recognise it

| Version | Start of the file |
|---|---|
| 1.0 | `FF FE`, then `<?xml version="1.0"?>` and `<stitchProject`, all in UTF-16 with the low byte first |
| 2.0 | `EF BB BF`, then `<?xml version="1.0" encoding="utf-8"?>` and `<stitchProject version="2.0" cameraMotion="` |

BeepFX, DigiTrax, PhotoStage and others use `.spj` too.

## Versions and variants

1.0 and 2.0, which differ in the text encoding and in many names. Which version of ICE wrote which wasn't found.

## What opens it

| Program | What it does |
|---|---|
| Image Composite Editor | reads and writes |
| [writeSPJ.py](https://github.com/yuji3w/ladybug/blob/f756580ad2406be02af51f51a097def3daf8f3d3/utils/writeSPJ.py) (Python, no licence given) | writes version 2.0 from a folder of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TrID: version 1](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28spj%29%20%28text_xml%29%20Microsoft%20ICE%20Stitch%20Project.yaml) and [version 2](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28spj%29%20%28text_xml%29%20Microsoft%20ICE%20Stitch%20Project%20%28v2%29.yaml): the start and the names inside
- [writeSPJ.py](https://github.com/yuji3w/ladybug/blob/f756580ad2406be02af51f51a097def3daf8f3d3/utils/writeSPJ.py): the smallest file that is meant to work

Two searches found no page by Microsoft about the format.

## Samples

- A [font project](https://github.com/ctrlcctrlv/kjv1611/tree/f957694f8eef31f997ae3ff17880c76292441774/KJV%20glyphs/misc) (OFL) and the [photos of a circuit board](https://github.com/RndMnkIII/Konami_arcade/tree/0f2e6cc61715c18427277e693a29b444da8f67ff/Aliens/Documentation/photos/stich) (no licence given) each have one. They were not opened.

## Original software

Microsoft has [withdrawn the program](https://www.microsoft.com/en-us/research/project/image-composite-editor/). Version 1.3.5 was [offered in 2010](https://web.archive.org/web/20110101121443/http://research.microsoft.com/en-us/um/redmond/groups/ivm/ICE). Copies at the Internet Archive, not opened for this page:

- [versions 1.4.4 (64-bit) and 2.0.3](https://archive.org/details/ice-2.0.3-for-32-bit-windows_202303)
- [version 2.0.3](https://archive.org/details/microsoft-image-composite-editor), 32-bit and 64-bit

## Related formats

None recorded yet.

## Technical specification

The version 2.0 file that writeSPJ.py makes:

| Element | Attributes |
|---|---|
| `stitchProject` | `version` ("2.0"), `cameraMotion` ("rigidScale"), `projection` ("perspective") |
| `sourceImages`, inside it | none |
| `sourceImage`, one for each photo | `filePath` |

A file saved by ICE has more. TrID's list for version 2.0 names a `vignetteCorrection` with `redFactor`, `greenFactor` and `blueFactor`, `globalIntensityScale`, `cameraPose` and `tolerance`. For version 1.0 it names `sourceImages`, `stitchParams`, `motionModel`, `camOrient`, `image src`, `rotation` and `mapping`. TrID gives these in capitals; the lower-case spelling here is a guess for all that aren't in the table.

## Open questions and notes

- The other values of `cameraMotion` and `projection`, and what the numbers of the camera pose mean.

## Sources

- Date: not found. Microsoft dates the project page 3 December 2008, which is no date for the file.
- [Microsoft Research: ICE](https://www.microsoft.com/en-us/research/project/image-composite-editor/)
- [ICE 1.3.5, archived](https://web.archive.org/web/20110101121443/http://research.microsoft.com/en-us/um/redmond/groups/ivm/ICE)
- [TrID, version 1](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28spj%29%20%28text_xml%29%20Microsoft%20ICE%20Stitch%20Project.yaml)
- [TrID, version 2](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28spj%29%20%28text_xml%29%20Microsoft%20ICE%20Stitch%20Project%20%28v2%29.yaml)
- [writeSPJ.py](https://github.com/yuji3w/ladybug/blob/f756580ad2406be02af51f51a097def3daf8f3d3/utils/writeSPJ.py)
