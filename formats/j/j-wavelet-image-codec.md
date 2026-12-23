---
id: j-wavelet-image-codec
name: "J Wavelet Image Codec"
also_known_as: []
kinds: ["raster"]
extensions: ["wic"]
mime_types: []
platforms: []
developers: []
first_released: "<=2000"
date_basis: "sourced"
registry_ids:
  just_solve: "J Wavelet Image Codec"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification", "samples"]
---

# J Wavelet Image Codec

J Wavelet Image Codec format, or JWIC file format, is a raster image format associated with the JavaWIC and JWICTranslator software by Sasha Chukov. It uses [wavelet compression](https://fileformats.archiveteam.org/wiki/wavelet_compression). The J stands for Java.

## How to recognise it

One version of the format starts with signature bytes `1b 7a fb 30`.

A later version starts with `fa de ba be`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder for both header generations; not independently checked |
| XnView | needs a closed or Windows-only part |

PNGCrushCS says its layout came from: vendor's own software (the JWIC sources).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (read/write)
- [Sasha's BeOS software page](http://wavlet.chat.ru/beos.html) → JWICTranslator... (Some sample images might be NSFW.)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- Compression: Joonas Lehtinen's GWIC research codec: zerotree wavelet with a JBIG QM coder, per PNGCrushCS

## Technical specification

Not written yet.

## Open questions and notes

- written by Sasha Chukov's JWICTranslator, per FileInfo

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/J_Wavelet_Image_Codec>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/J_Wavelet_Image_Codec), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/Wic>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 219
- <https://fileinfo.com/extension/wic>
