---
id: alias-pix
name: "Alias PIX"
also_known_as: ["Vivid IMG", "Alias Matte"]
kinds: ["raster"]
extensions: ["img", "pix", "als"]
mime_types: []
platforms: ["IRIX", "Windows"]
developers: ["Alias Research"]
first_released: "<=1996"
date_basis: "sourced limit: the date of a description; our estimate without a source: about 1985"
registry_ids:
  just_solve: "Alias PIX"
  pronom: ["fmt/1092"]
  wikidata: ["Q28205670", "Q30311736"]
  loc: []
  dexvert: ["aliasPIX"]
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Alias PIX

Alias PIX is a raster image file format. It contains a 24-bit "true color" image, compressed with [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding).

For practical purposes, it is identical to Vivid IMG format, though there might be a small difference in how the unimportant fields are defined.

There is also a (rare?) 8-bit single-sample variant, which might technically be called "Matte" format, instead of "PIX".

## How to recognise it

Robust identification of an Alias PIX file from its contents is challenging.

The field at offset 8 is 24 (`00 18`), or 8 for Matte format.

The field at offset 4 (x-offset) is almost always 0. 

The field at offset 6 (y-offset) is almost always 0, or one less than the height, or equal to the height.

Other tests could be to check that the dimensions seem sane, or to decompress part of the image and check for errors.

Names other tools give it: `Alias PIX`, `Alias/Wavefront PIX image (alias_pix)`, `deark: alias_pix`, `Alias Wavefront :alias:`, `Vivid :vivid:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| PIX | not found | 24 bits per pixel | [Autodesk](https://download.autodesk.com/us/alias/2012help/files/GUID-FD35BBF5-820E-43C8-81DC-4BA6E1F9D86-1476.htm) |
| Matte | not found | 8 bits per pixel, for how much of each pixel is covered; kept in a separate file | [Autodesk](https://download.autodesk.com/us/alias/2012help/files/GUID-3F9E1BF1-F8A0-4374-BA2A-5A2D5DEFC79-1477.htm) |
| Vivid IMG | not found | Practically the same layout, from another program | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Alias_PIX) |

PRONOM lists the format as [fmt/1092](https://pronom.nationalarchives.gov.uk/fmt/1092). Alias's 2012 help says the program no longer writes it.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| deark | decodes the picture |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "PIX")
- [deark](https://entropymine.com/deark/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

- [Alias PIX File Format Information](https://www.martinreddy.net/gfx/2d/PIX.txt)
- [Autodesk website: Alias Pix image file](https://download.autodesk.com/us/alias/2012help/files/GUID-FD35BBF5-820E-43C8-81DC-4BA6E1F9D86-1476.htm)
- [Autodesk website: Matte file](https://download.autodesk.com/us/alias/2012help/files/GUID-3F9E1BF1-F8A0-4374-BA2A-5A2D5DEFC79-1477.htm)

## Samples

- [dexvert samples: aliasPIX](https://sembiance.com/fileFormatSamples/image/aliasPIX/)

## Original software

None recorded yet.

## Related formats

- [RLA](../r/rla.md): a different format from the same line of companies

## Technical specification

From Autodesk's help and Martin Reddy's copy of an older note. Numbers are big-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | x offset, unused |
| 6 | 2 | y offset, unused |
| 8 | 2 | bits per pixel: 24, or 8 for matte files |

Pixels follow from the top row down as runs that never cross the end of a row. A run is a count from 1 to 255 and then blue, green and red, or one coverage value in a matte file.

## Open questions and notes

- The first date was not found. Alias was founded in 1983 and released its first program in 1985; whether that wrote PIX files was not found.

## Sources

- Date, as a limit: [Alias PIX notes](https://www.martinreddy.net/gfx/2d/PIX.txt), 1996
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Alias_PIX), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 15
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/aliasPIX.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/aliasPIX.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 36
- [Autodesk: Alias Pix image file](https://download.autodesk.com/us/alias/2012help/files/GUID-FD35BBF5-820E-43C8-81DC-4BA6E1F9D86-1476.htm) and [Matte file](https://download.autodesk.com/us/alias/2012help/files/GUID-3F9E1BF1-F8A0-4374-BA2A-5A2D5DEFC79-1477.htm)
- [Alias PIX notes](https://www.martinreddy.net/gfx/2d/PIX.txt), 1996
- [Wikipedia: Alias Systems Corporation](https://en.wikipedia.org/wiki/Alias_Systems_Corporation)
