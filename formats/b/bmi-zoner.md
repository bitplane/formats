---
id: bmi-zoner
name: "BMI (Zoner)"
also_known_as: ["Zoner Bitmap"]
kinds: ["raster"]
extensions: ["bmi"]
mime_types: []
platforms: ["Windows"]
developers: ["ZONER software"]
first_released: "?1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "BMI (Zoner)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zonerBitmap"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# BMI (Zoner)

BMI (Zoner Bitmap) is a raster image file format associated with graphics applications from Zoner, Inc. It uses [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression.

See also [ZMF (Zoner)](../z/zmf-zoner.md).

## How to recognise it

The file starts with `ZonerBMI`; deark expects the letter `a` after it. The extension is `.bmi`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [LibreOffice](https://www.libreoffice.org/)
- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf) - zmf2svg, etc.
- Some or all versions of [Zoner Photo Studio](https://www.zoner.com/)

## Documentation

- [deark: `bmi.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmi.c), a reader with notes on the layout
### More links
- [Zoner](https://www.zoner.com/)

## Samples

- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf): src/test/data/bitmap.bmi
- [dexvert samples: zonerBitmap](https://sembiance.com/fileFormatSamples/image/zonerBitmap/)
- [Files from LibreOffice/libzmf test set](https://gerrit.libreoffice.org/gitweb?p=libzmf-test.git;a=tree;f=testset/Bitmap;h=dfd3788466d774f3e8be59c58edda16f8c96d28c;hb=HEAD) (the site refuses automated readers; not checked)

## Original software

- [Zoner Draw 4, trial version](https://archive.org/details/tucows_219224_Zoner_Draw), September 2001, for Windows, with a tool for GIF animations and a browser for pictures
- [Site of the maker in 2002](https://web.archive.org/web/20020118194838/http://www.zoner.com/), with pages on Zoner Draw 3 and 4; whether the installers were saved was not found out

None of them was opened for this page.

## Related formats

- [ZMF (Zoner)](../z/zmf-zoner.md): the vector format of the same company, which can hold BMI pictures

## Technical specification

From deark's source; its author says that it is not based on a specification. Numbers are little-endian, 2 bytes each unless noted. After the 9 bytes at the start come width, height, palette (0 or 1), bits per pixel, an unknown number and the number of table entries. A palette follows if there is one: 2 to the power of the bits per pixel colours, 4 bytes each: blue, green, red and one more. The table has a kind (2 bytes) and a place (4 bytes) for each entry: 1 is a picture, 3 a comment.

The place counts from the start of the file. A picture has its own width, height, bits per pixel (1, 4, 8 or 24) and palette (0 or 1; without one the palette at the start is used), 2 unknown bytes, the unpacked size of all pixels (4 bytes) and the largest unpacked size of a block (2 bytes). Then come its palette, if there is one, and the pixels. They are cut into blocks, and each block is packed with zlib by itself. Before each block stand its packed length (2 bytes) and one more byte, which the length doesn't count. The blocks are joined until the unpacked size is reached. Rows are filled up to 4 bytes, the top one is first, and with 24 bits a pixel is blue, green, red.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BMI_(Zoner)), CC0
- [deark: `modules/bmi.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmi.c)
- [deark: `bmi.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmi.c)
