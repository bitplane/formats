---
id: mrsid
name: "MrSID"
also_known_as: ["Multiresolution Seamless Image Database"]
kinds: ["scientific or geospatial"]
extensions: ["sid"]
mime_types: ["image/x-mrsid"]
platforms: []
developers: ["Los Alamos National Laboratory", "LizardTech", "Extensis", "GeoWGS84"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1998"
registry_ids:
  just_solve: "MrSID"
  pronom: ["fmt/392"]
  wikidata: []
  loc: ["fdd000031", "fdd000184"]
  dexvert: ["mrSIDImage"]
opened_by: "unproven decoder only"
status: researched
needs: ["specification"]
---

# MrSID

A format for very large maps and air photos, packed so that any part can be shown quickly at any size. It came from research at Los Alamos National Laboratory. LizardTech sold it for many years; the software now belongs to GeoWGS84.

## How to recognise it

Begins with `msid`. The extension is `.sid`.

Names other tools give it: `LizardTech MrSID photo`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MG2 (second generation) | by 1996 | Lossy only | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000031.shtml) |
| MG3 | not found | Can also pack without loss | [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000184.shtml), [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MrSid/SPEC.md) |
| MG4 | by July 2009 | More bands, such as infrared and transparency | [Wikipedia](https://en.wikipedia.org/wiki/MrSID), [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MrSid/SPEC.md) |

PRONOM lists one kind, [fmt/392](https://pronom.nationalarchives.gov.uk/fmt/392).

## What opens it

| Program | What it does |
|---|---|
| MrSID Decode SDK | the owner's own reader; free of charge, but closed, and its licence forbids studying how it works |
| GDAL, ImageMagick, XnView | read files only with the owner's closed software |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MrSid) (C#) | the only open decoder that was found: MG2, MG3 and MG4 with 8 bits, and some MG4 with 16 bits; refuses the rest |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The owner never published a description.

- [PNGCrushCS: `SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MrSid/SPEC.md), a long description worked out from files. The project says that it did not use the owner's software, and that its results match published pictures
- [US patent 5,710,835](https://patents.google.com/patent/US5710835A/en), about the method the format grew from
- Library of Congress: [MG2](https://www.loc.gov/preservation/digital/formats/fdd/fdd000031.shtml) and [MG3](https://www.loc.gov/preservation/digital/formats/fdd/fdd000184.shtml)

## Samples

- [Files on GDAL's server](https://download.osgeo.org/gdal/data/mrsid/)

## Original software

GeoExpress, from the owner, writes the format. It is sold, and no free copy was looked for.

## Related formats

- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): also uses wavelets; the Library of Congress uses it for its newer map pictures
- [ECW](../e/ecw.md): a rival format for the same kind of pictures

## Technical specification

This is known only from PNGCrushCS. All versions use wavelets: the picture is split into a small copy and the details that are missing from it, again and again. MG2 packs the numbers with Huffman codes. MG3 and MG4 use an arithmetic coder, like JPEG 2000.

## Open questions and notes

- Wikipedia says that there is no open-source decoder. PNGCrushCS is newer than that.

## Sources

- Date: <https://www.loc.gov/preservation/digital/formats/fdd/fdd000184.shtml>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MrSID), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MrSid>
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- [gdal: `doc/source/drivers/raster/mrsid.rst` line 19](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/mrsid.rst#L19)
- [dexvert](https://github.com/Sembiance/dexvert)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 285
- <https://download.osgeo.org/gdal/data/mrsid/>
- [gdal: `doc/source/drivers/raster/mrsid.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/mrsid.rst)
- <https://en.wikipedia.org/wiki/MrSID>
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000031.shtml>
- [PNGCrushCS: `SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MrSid/SPEC.md)
