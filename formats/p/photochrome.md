---
id: photochrome
name: "PhotoChrome"
also_known_as: []
kinds: ["raster"]
extensions: ["pcs"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: ["Douglas Little"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "PhotoChrome"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["photoChrome"]
opened_by: "open tool"
status: researched
needs: []
---

# PhotoChrome

PhotoChrome (or PhotoChrome Screen) is a raster image file format used on Atari ST computers. It is associated with the PhotoChrome image viewer and converter software by Douglas Little. Later versions of PhotoChrome, from version 5, can only encode images and doesn't include a viewer.

## How to recognise it

Files start with bytes `01 40 00 c8` (representing the width and height).

Names other tools give it: `PhotoChrome bitmap`.

The two numbers are big-endian: 320 and 200.

## Versions and variants

| Program version | Date | What changed | Source |
|---|---|---|---|
| 1 to 4 | 1990-1992 | 320x199 with 48 colour changes per line, one or two screens | [author's page](https://www.leonik.net/dml/sec_pcs.py) |
| 5 | 2012 | converter for other computers too | same |
| 6.2 | 2015 | "extended PCS" for custom screen modes | same |
| 6.44 | 2026 | file formats documented in its download | same |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | reads the 320x200 kind with one or two screens, in ST and STE colours; no writing; no sign of support for extended PCS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [PhotoChrome](http://www.page6.org/st_lib/standard/st0788.php)

## Documentation

- [Atari Forum Wiki: PhotoChrome file format](https://temlib.org/AtariForumWiki/index.php/PhotoChrome_file_format), with code for finding the colour of a pixel

## Samples

- <http://cd.textfiles.com/suzybatari2/pcs/>
- <https://web.archive.org/web/20151028055114/http://samples.libav.org/image-samples/atarist/photochrome/> (archived copy)
- [RECOIL sample files](http://recoil.sourceforge.net/examples.zip) → PAROT2.PCS, TIGER.PCS
- [PhotoChrome](http://www.page6.org/st_lib/standard/st0788.php) → BAY2.PCS, BETTY.PCS
- [dexvert samples: photoChrome](https://sembiance.com/fileFormatSamples/image/photoChrome/)

## Original software

- [PhotoChrome](https://www.leonik.net/dml/sec_pcs.py), by its author; still updated; for Atari ST, Windows, macOS and Linux

## Related formats

- [Spectrum 512](../s/spectrum-512.md): the same trick of changing colours along the line

## Technical specification

After width, height, a byte for the number of screens and a byte for 50 or 60 Hz come the packed screen and the packed palettes, and then the same again if there is a second screen. The second screen may be stored as its difference from the first. The four bitplanes are stored whole, one after another. There are three palettes of 16 colours for each line.

In byte 4, 0 means one screen, and any other value two. With two screens, the pixels of the second are stored as an XOR with those of the first if bit 0 of that byte is 0, and its palettes if bit 1 is 0.

Each packed block, first the pixels and then the palettes, begins with the number of codes, 2 bytes. A code is one byte:

| Code | Meaning |
|---|---|
| 0 | a 2-byte count, then a value to repeat |
| 1 | a 2-byte count, then that many plain values |
| 2 to 127 | the next value, repeated that many times |
| 128 to 255 | 256 − code plain values |

Nothing is added to a count. A value has 1 byte in the pixels and 2 bytes in the palettes. The pixels unpack to 32,000 bytes, four planes of 200 rows with 40 bytes. The palettes unpack to 199 × 3 + 1 sets of 16 colours, 96 bytes for each line. The first set belongs to row 1 of the picture, as row 0 isn't used.

The set to use depends on the place x in the line and on the number c of the colour (RECOIL):

| Colours | First set | Second | Third | First set of the next line |
|---|---|---|---|---|
| 0 to 13 | x below 4c | from 4c | from 4c + 76 | from 176 + 10c, or 6 less if c is odd |
| 14, 15 | x below 4c | from 4c | from 4c + 92 | |

What the ArchiveTeam wiki says:

### Format

Files have a 6-byte fixed header. It is followed by several segments containing the palette and pixel data, which are [RLE-compressed](https://fileformats.archiveteam.org/wiki/Run-length_encoding).

The image dimensions are always 320×200 pixels, but the first row is typically not used (apparently due to hardware limitations), making them effectively 320×199.

Some PhotoChrome files contain two separate images. On an actual Atari ST computer, the viewer would be expected to average them together using temporal dithering, to simulate more colors than the computer could actually display.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Author's page](https://www.leonik.net/dml/sec_pcs.py): versions 1 to 4 were made in 1990 to 1992
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PhotoChrome), CC0
- [dexvert: `src/format/image/photoChrome.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/photoChrome.js)
- [recoil: `recoil.fu` line 14160](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14160)
- <https://www.leonik.net/dml/sec_pcs.py>
