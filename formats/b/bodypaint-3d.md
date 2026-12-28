---
id: bodypaint-3d
name: "BodyPaint 3D"
also_known_as: ["B3D"]
kinds: ["raster"]
extensions: ["b3d", "b2d"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Maxon"]
first_released: "2000"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "BodyPaint 3D"
  pronom: ["fmt/1181"]
  wikidata: []
  loc: []
  dexvert: ["b3dImage"]
opened_by: "unproven decoder only"
status: researched
needs: ["versions"]
---

# BodyPaint 3D

BodyPaint 3D is an image and texture editor designed for use by 3D artists. Its native B3D format is apparently actually a 2D image format, but the images are intended to be imported into 3D modeling software for use on objects therein (where they are transformed to appear as if they are actually on a 3D object seen with proper perspective and angle).

This file format is unrelated to the [Blitz3D Model](https://fileformats.archiveteam.org/wiki/Blitz3D_Model) format or [BVE object formats](https://fileformats.archiveteam.org/wiki/BVE_object_formats), which also use a .b3d extension.

## How to recognise it

The file starts with the letters `AC4DBody`. The extension is `.b3d`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Bodypaint 3D | not given | [fmt/1181](https://pronom.nationalarchives.gov.uk/fmt/1181) |

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: walks the tag stream and decompresses the painted bitmap; not independently checked |
| XnView | stored pictures only |

PNGCrushCS says its layout came from: real sample files (ten samples).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [PNGCrushCS: BodyPaint3D](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BodyPaint3D/BodyPaint3DFile.cs), notes on the layout

## Samples

- [dexvert samples: b3dImage](https://sembiance.com/fileFormatSamples/image/b3dImage/)
- [Cinema 4D XL 6.207 with BodyPaint 3D](https://archive.org/details/cinema-4-d-xl-6-ne-boss-anciit-donk): textures such as `BP3D Examples/Candle_Stick/TEX/candle_Color_1.b3d`, `Female_Head` and `Metalfish`, made by Maxon in October 2000, in the second of its two RAR files. Known from the list of the archive; they were not opened

## Original software

- BodyPaint 3D by Maxon, for Windows and Macintosh; it writes the format. Since R21 it is part of Cinema 4D.
- [Cinema 4D XL 6.207 with BodyPaint 3D](https://archive.org/details/cinema-4-d-xl-6-ne-boss-anciit-donk) (2000), for Windows, archive.org
- Maxon's demos of Cinema 4D [R12](https://archive.org/details/C4D-R12.043-DEMO) and [R13](https://archive.org/details/C4D-R13.017-DEMO) (2011), archive.org

None of them was opened for this page.

## Related formats

None found yet.

## Technical specification

From PNGCrushCS, which worked it out from ten files; there is no other source except PRONOM for the first eight bytes. Numbers are big-endian. After `AC4DBody` the file is a chain of records without lengths, so a reader must go through all of them. A record starts with the tag 1, a name of four letters and a second number (4 bytes), and ends with the tag 2. Every value in between has a tag of one byte (hexadecimal):

| Tag | Value |
| --- | --- |
| `0F`, `13` | whole or decimal number, 4 bytes |
| `15` | 1 byte |
| `80`, `82` | bytes or a text: the length in bytes (4 bytes), then the data |
| `0C` | a line of pixels: 1 for PackBits, then a value with the tag `80` |

`BdTx` holds the width, the height and a number for the kind of colours. `BdLy` describes a layer. `BdVx` holds pixels: left, top, right and bottom edge, the number of channels (1 or 3), then the lines. For each row there are red, green and blue one after the other, each packed with PackBits: a byte n below 128 is followed by n + 1 plain bytes, and above 128 the next byte is repeated 257 − n times; 128 is skipped. With layers, the finished picture comes first.

## Open questions and notes

- XnView lists `.b2d` as "TopDesign Thumbnail". PNGCrushCS found that XnView reads it with the same code.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cinema_4D>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BodyPaint_3D), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/BodyPaint3D>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 63
- [fmt/1181](https://pronom.nationalarchives.gov.uk/fmt/1181)
- [Cinema 4D XL 6.207 with BodyPaint 3D](https://archive.org/details/cinema-4-d-xl-6-ne-boss-anciit-donk)
- [Demo of Cinema 4D R12](https://archive.org/details/C4D-R12.043-DEMO)
- [Demo of Cinema 4D R13](https://archive.org/details/C4D-R13.017-DEMO)
