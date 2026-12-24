---
id: j-wavelet-image-codec
name: "J Wavelet Image Codec"
also_known_as: ["JWIC"]
kinds: ["raster"]
extensions: ["wic"]
mime_types: []
platforms: ["BeOS", "Java"]
developers: ["Sasha Chukov"]
first_released: "2000"
date_basis: "sourced; the BeOS translator's release date, the Java version may be older"
registry_ids:
  just_solve: "J Wavelet Image Codec"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# J Wavelet Image Codec

J Wavelet Image Codec (JWIC) is a lossy picture format by Sasha Chukov, used by a Java decoder called JavaWIC and by JWICTranslator, an add-on that let BeOS programs open and save it. It uses [wavelet compression](https://fileformats.archiveteam.org/wiki/wavelet_compression). The J stands for Java. It has nothing to do with Microsoft's Windows Imaging Component, also called WIC.

## How to recognise it

One version of the format starts with signature bytes `1b 7a fb 30`.

A later version starts with `fa de ba be`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | by 11 January 2000 | Signature `1b 7a fb 30`. JWICTranslator for BeOS r4.5 has this release date | [author's page](https://wavlet.chat.ru/beos.html), [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Wic) |
| 1.01 | not given | Signature `fa de ba be`. For BeOS 5, "full compatible with Java decompressor" | [author's page](https://wavlet.chat.ru/beos.html), [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Wic) |

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder for both header generations; not independently checked |
| XnView | needs a closed or Windows-only part |
| JWICTranslator (BeOS, source available) | the author's own; reads and writes |
| JavaWIC (Java) | the author's own decoder |

PNGCrushCS says its layout came from: vendor's own software (the JWIC sources).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No written description was found. The author's page offers the source of JWICTranslator 1.01, which documents the format: <https://wavlet.chat.ru/beos.html>

## Samples

None recorded yet.

## Original software

- JWICTranslator for BeOS r4.5 and 1.01 for BeOS 5, both with source, and the JavaWIC decompressor: <https://wavlet.chat.ru/beos.html>. The page says the archive includes sample .wic files. It writes the format.

## Related formats

- Compression: Joonas Lehtinen's GWIC research codec: zerotree wavelet with a JBIG QM coder, per PNGCrushCS

## Technical specification

From PNGCrushCS's reader, whose notes say it follows the JWICTranslator sources; not checked against those sources here.

- 32-byte little-endian header: signature (4 bytes), version (2) at 4, width and height (2 each) at 6, resolution (2) at 10, scale of the colour channels (4) at 12, colour model (1; 0 grey, 1 deep grey, 2 colour) at 16, wavelet used (1) at 17, size of the padded matrix (2 each) at 18, number of pyramid levels for brightness and for colour (1 each) at 22, number of bits (4) at 24, and number of top planes (4) at 28.
- The picture is a wavelet pyramid coded by zerotree, one bit plane at a time, through the JBIG QM arithmetic coder.
- Colour pictures are stored as YIQ with the colour channels halved horizontally. The two versions put the channels in a different order.

## Open questions and notes

- PNGCrushCS says the coder is Joonas Lehtinen's GWIC research codec carried over to BeOS and Java. This was not confirmed elsewhere.
- Samples: only those said to be inside the author's download were found.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/J_Wavelet_Image_Codec>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/J_Wavelet_Image_Codec), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/Wic>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 219
- <https://fileinfo.com/extension/wic>
- Date and software: <https://wavlet.chat.ru/beos.html>
