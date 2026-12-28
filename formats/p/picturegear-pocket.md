---
id: picturegear-pocket
name: "PictureGear Pocket"
also_known_as: []
kinds: ["raster"]
extensions: ["prc"]
mime_types: []
platforms: ["Palm OS"]
developers: ["Sony"]
first_released: "~2000"
date_basis: "estimate, with a sourced limit of >=2000"
registry_ids:
  just_solve: "PictureGear Pocket"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples"]
---

# PictureGear Pocket

PictureGear Pocket is a picture album application developed by Sony, for Sony's CLIÉ PDA devices.

PictureGear is also spelled Picture Gear. CLIÉ is also spelled CLIE.

The CLIÉ runs a version of PalmOS. Data associated with PictureGear Pocket can apparently be exported in the form of a [Palm PRC](https://fileformats.archiveteam.org/wiki/PRC_(Palm_OS)) file.

Ed. note: Some information in this article is based on analysis of PRC files that [XnView](https://fileformats.archiveteam.org/wiki/XnView) (a third-party application) creates, and has not been confirmed by official sources.

## How to recognise it

PictureGear Pocket PRC files are based on [PRC](https://fileformats.archiveteam.org/wiki/PRC_(Palm_OS)) format, and apparently have ASCII "`IMVSIMVS`" at offset 60.

## Versions and variants

| Colour | What differs |
|---|---|
| 8 bits | has a palette; the only kind older software makes |
| 16 bits | no palette; version number 0x0110 |

From PNGCrushCS's layout notes.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder with SPEC.md; not independently checked |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: vendor's own software (Sony's libprcim.dll, and twelve Sony samples).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- PictureGear Lite - Software for managing picture files, covered in the PictureGear Pocket documentation. Presumably, at least some versions can do something with PictureGear Pocket pictures.
  - [PictureGear v4.1 Lite](https://archive.org/details/PictureGear_Version_4.1_Lite_Sony_1999)

## Documentation

### More links

- [PictureGear Pocket Operating Instructions v1.12](https://www.manualslib.com/products/Sony-Picturegear-Pocket-6117450.html)
- [PictureGear Pocket Operating Instructions v2.0](https://web.archive.org/web/20191121034832/https://docs.sony.com/release/PEGN760C_PG_v2.0.pdf) (archived copy)

- [CLIÉ](https://en.wikipedia.org/wiki/CLI%C3%89)
- [PNGCrushCS: SPEC.md](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PictureGearPocket/SPEC.md): a full layout. It says the layout was worked out from three releases of Sony's own picture library and twelve Sony samples.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sony PictureGear Studio](../s/sony-picturegear-studio.md)
- [PRC (Palm OS)](https://fileformats.archiveteam.org/wiki/PRC_(Palm_OS))

## Technical specification

A Palm OS resource database with the type and creator `IMVS`, high byte first. It holds a 44x44 thumbnail and the picture. Each has an information record, a list of frames and its tiles, usually 32x32 pixels, which can be run-length coded. This follows PNGCrushCS's notes and has not been checked against another source.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/CLI%C3%89>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PictureGear_Pocket), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PictureGearPocket>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 343
- <https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PictureGearPocket/SPEC.md>
