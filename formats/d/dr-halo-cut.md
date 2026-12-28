---
id: dr-halo-cut
name: "Dr. Halo CUT"
also_known_as: []
kinds: ["raster"]
extensions: ["cut"]
mime_types: []
platforms: ["DOS"]
developers: ["Media Cybernetics"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Dr. Halo CUT"
  pronom: ["x-fmt/316"]
  wikidata: ["Q28205948"]
  loc: []
  dexvert: ["drHalo"]
opened_by: "library"
status: researched
needs: []
---

# Dr. Halo CUT

Dr. Halo CUT is a clipping format associated with the Dr. Halo line of raster image editing software for DOS. For more information about the software and its other formats, refer to [Dr. Halo PIC](../d/dr-halo-pic.md).

## How to recognise it

There's no easy way to identify a CUT file, from its contents. The bytes at offset 4 and 5 should be `0x00`, but that's not very helpful.

Checking that the width and height fields are sane could help screen out some files, but note that legitimate CUT files can be quite large. For one thing, up to 2400×3150 pixels is possible using the virtual page feature in Dr. Halo II (CGA modes).

Names other tools give it: `Dr. Halo device dependent bitmap`, `Dr. Halo Palette`, `deark: drhalo`, `Dr Halo :cut:`.

## Versions and variants

No versions are known. The palette, if there is one, is in a separate [`.pal`](https://fileformats.archiveteam.org/wiki/Dr._Halo_PAL) file.

PRONOM: [x-fmt/316](https://pronom.nationalarchives.gov.uk/x-fmt/316).

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads; uses the `.pal` file if it is beside the picture, otherwise shows grey |
| deark | decodes the picture |
| RECOIL | decodes the picture |
| abydosconvert | decodes the picture |
| Farbfeld Utilities | reads and writes, according to the ArchiveTeam wiki |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor, Tom's Viewer | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dr. Halo File Format Summary](https://www.fileformat.info/format/drhalo/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)

### More links

- <https://web.archive.org/web/20191231015527/http://whatis.rest7.com/how-to-open-cut-file>
- [DR_HALO.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FDRHALO%2FDR_HALO.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <http://cd.textfiles.com/fantaziasampler/CLIPART/CUT/>
- [Game Empire Shareware Demo Disc](https://archive.org/details/GamesEmp) → SOFT/NEW/PRO7/*.CUT
- <http://cd.textfiles.com/librisbritannia/GRAPHICS/CLIPDRHA/> ...
- [dexvert samples: drHalo](https://sembiance.com/fileFormatSamples/image/drHalo/)
- [MARBLES.CUT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FDRHALO%2FMARBLES.CUT), [VENUS.CUT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FDRHALO%2FVENUS.CUT), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- Dr. Halo, Media Cybernetics, DOS; writes the format. See [Dr. Halo PIC](../d/dr-halo-pic.md)

## Related formats

- [Dr. Halo PIC](../d/dr-halo-pic.md): the same program's main picture format

## Technical specification

From the Encyclopedia of Graphics File Formats: little-endian. A 6-byte header: width, height and a zero. Each line starts with its packed length (2 bytes) and is packed separately. A control byte with the top bit set repeats the next byte; without it, that many bytes follow as they are; the low 7 bits are the count, and a count of 0 ends the line. The length counts that last byte too, but not its own two. Rows go from top to bottom.

ImageMagick also takes files with 1 or 4 bits per pixel: it adds up the counts of the first line and compares them with the width. In deark a pixel always has 8 bits.

The `.pal` file: `AH`, version, size (2 bytes each), kind `0A` and a second kind (1 byte each, 0 for a palette that isn't tied to a card), card, mode, highest colour number, highest red, green and blue (2 bytes each), a name (20 bytes), and from byte 40 red, green and blue for each colour, 2 bytes each. A colour never crosses a border of 512 bytes; it starts behind it instead. The values go from 0 to 255 unless the header gives a larger highest value ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/drhalo.c)).

What the ArchiveTeam wiki says:

### Discussion

CUT is a raster image format with 8 bits per pixel, compressed with [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding).

To load a CUT file in Dr. Halo III (and presumably other versions):
- Right-click the scissors icon. A dialog box will open.
- Type the filename, or left-click the "?" icon to select it from a list.
- Left-click the diskette icon with the arrow pointing up.
- The dialog box will close. Move the mouse to choose where to paste the image. Left-click when ready.

Unlike [PIC](../d/dr-halo-pic.md), CUT can be said to be "device independent", in that there's a universal way to decode the pixel values. Unfortunately, CUT does not contain information about what colors those values map to. Only bi-level or grayscale CUT files are reasonably portable. A CUT file could have a companion [PAL file](https://fileformats.archiveteam.org/wiki/Dr._Halo_PAL) to supply color information, though this "CUT+PAL" format is not handled automatically by the Dr. Halo software.

Assuming a PAL file is not present or not supported, it seems that the usual practice is to interpret the image as grayscale, with black=0. But different viewers use different logic for guessing the code that should be interpreted as white.

## Open questions and notes

- reads the separate .pal file if it is beside the picture, otherwise shows grey

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Dr._Halo_CUT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dr._Halo_CUT), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 222
- [dexvert: `src/format/image/drHalo.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drHalo.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 126
- [im: `coders/cut.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/cut.c)
- [Dr. Halo File Format Summary](https://www.fileformat.info/format/drhalo/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
