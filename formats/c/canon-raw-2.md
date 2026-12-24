---
id: canon-raw-2
name: "Canon RAW 2"
also_known_as: ["CR2", "Canon Raw v2"]
kinds: ["camera raw"]
extensions: ["cr2"]
mime_types: ["image/x-canon-cr2"]
platforms: []
developers: ["Canon Inc."]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Canon RAW 2"
  pronom: ["fmt/592"]
  wikidata: ["Q27866048"]
  loc: []
  dexvert: ["cr2"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# Canon RAW 2

The unprocessed picture from the sensor of Canon's digital cameras. It came in 2004 with cameras such as the EOS 20D and the 1D Mark II, and replaced [CRW](../c/ciff-crw.md). [CR3](../c/canon-cr3.md) replaced it from 2018 on.

## How to recognise it

The file starts like a TIFF file, `49 49 2A 00`, and has `CR` at offset 8 and the version at 10.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| raw | 2004 | The full picture | [canon_cr2](https://github.com/lclevy/canon_cr2), [fmt/592](https://pronom.nationalarchives.gov.uk/fmt/592) |
| sRaw | 2007 | A quarter of the pixels, stored as brightness and colour; first in the EOS-1D Mark III | [canon_cr2](https://github.com/lclevy/canon_cr2) |
| sRaw1, mRaw | not found | Half of the pixels; first in the 50D and 5D Mark II | as above |
| Dual Pixel | <=2016 | Adds a second picture taken with half of each pixel; 5D Mark IV | as above |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |
| abydosconvert | decodes the picture |
| darktable_cli | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Understanding what is stored in a Canon RAW .CR2 file](https://github.com/lclevy/canon_cr2) by Laurent Clévy, a detailed study
- [libcraw2](https://github.com/lclevy/libcraw2) by the same author: tools to look inside the files
- [LibRaw](https://www.libraw.org/), a reader
- [PRONOM: fmt/592](https://pronom.nationalarchives.gov.uk/fmt/592)

## Samples

- [dexvert samples: cr2](https://sembiance.com/fileFormatSamples/image/cr2/)

## Original software

- The cameras write the format. Canon's own programs were not looked at for this page.

## Related formats

- [TIFF](../t/tiff.md): the format it is built on
- [CRW](../c/ciff-crw.md): the format before it
- [Canon CR3](../c/canon-cr3.md): the format after it

## Technical specification

From Clévy's study. The file is a TIFF file with four parts, called IFD0 to IFD3. After the usual TIFF header of 8 bytes come the letters `CR`, the version (2 and 0) and the place of IFD3, 4 bytes. IFD0 has a JPEG picture and leads to the camera settings, IFD1 has a small preview, IFD2 a small picture without packing, and IFD3 the values of the sensor with 12 or 14 bits.

These values are packed with the old [Lossless JPEG](../l/lossless-jpeg.md) method, not with JPEG-LS. The picture is cut into upright strips, stored from left to right. Tag `C640` in IFD3 has three numbers for this: the number of strips less one, their width, and the width of the last strip. The unpacked values fill the first strip row by row over its full height, then the next strip. Without this tag there is only one strip. The JPEG data has 2 or 4 components, but these are neighbouring pixels of the sensor's row, not colours: its width × its components is the width of the sensor. The small kinds have 3 components of 15 bits, brightness and two colour values with a sign, and two or more brightness values share the colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: [canon_cr2](https://github.com/lclevy/canon_cr2) (used by Canon's cameras since 2004); the ArchiveTeam wiki says 2001
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Canon_RAW_2), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/cr2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cr2.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 85
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [libcraw2](https://github.com/lclevy/libcraw2)
- [canon_cr2](https://github.com/lclevy/canon_cr2)
