---
id: spectra-zx-spectrum
name: "SPECTRA screen (ZX Spectrum)"
also_known_as: ["SPECTRA attribute mode picture"]
kinds: ["raster image"]
extensions: ["bin"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "2012"
date_basis: "sourced limit: the year the SPECTRA interface came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "second reader"]
---

# SPECTRA screen (ZX Spectrum)

Pictures for the SPECTRA, an interface of 2012 that connects a ZX Spectrum to a television by a SCART cable. It adds 31 display modes, with up to 64 colours. By its maker's count, colour can change with every second pixel and every row in the best of them.

## How to recognise it

There is no signature, and the file doesn't name its display mode. A plain file starts with the 6,144 bytes of the pixels, as an ordinary Spectrum screen does. Its size narrows the mode down; see below.

## Versions and variants

| Kind | What is in it |
|---|---|
| Binary | the pixels, then the colour bytes as they lie in memory, with `FF` in the gaps |
| Binary with display program | a small program in front, which loads the picture and sets the mode |
| Binary with display program for ROM | the same for address 0; the colour bytes follow the pixels without a gap |
| Tape | the same data in a `.tap` or `.tzx` file |

The SPECTRA Image Converter writes all of them. DaDither writes the plain one.

## What opens it

| Program | What it does |
|---|---|
| [SPECTRA Image Converter](http://www.fruitcake.plus.com/Sinclair/Spectrum/Spectra/SpectraInterface_Software_ImageConverter.htm) | makes the files from ordinary pictures, Windows |
| [DaDither](http://www.fruitcake.plus.com/Sinclair/Spectrum/Spectra/SpectraInterface_Software_DaDither.htm) | makes the files from ordinary pictures, Windows; its viewer plug-in shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SPECTRA Image Converter](http://www.fruitcake.plus.com/Sinclair/Spectrum/Spectra/SpectraInterface_Software_ImageConverter.htm), the maker's page on its converter, with the kinds of file
- [SPECTRA documentation](http://www.fruitcake.plus.com/Sinclair/Spectrum/Spectra/SpectraInterface_Documentation.htm), the maker's page with the manual and a summary of the display modes
- [Spectra.cpp](https://github.com/charlierobson/EightyOne/blob/4de3cdb8cff0060ad03e43ae2681b0628a9c5f5d/Source/Spectra/Spectra.cpp), the interface in the emulator EightyOne

## Samples

None recorded yet.

## Original software

- SPECTRA Image Converter, from the maker of the interface

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md), the ordinary screen
- [ZX Spectrum ULAplus](../z/zx-spectrum-ulaplus.md), another way to 64 colours

## Technical specification

This follows the emulator EightyOne for the memory, and the maker's page for the file. The offsets count from the start of the screen memory, which is also the start of the plain file.

**Pixels.** 256 by 192 pixels in 6,144 bytes, in the order of the ordinary [Spectrum screen](../s/scr-zx-spectrum.md).

**Colour bytes.** There are 32 for each row of cells, or 64 if a mode uses two bytes for a cell. The second bytes are a separate block. The table gives the rows of pixels in a cell; offsets are hexadecimal.

| Rows in a cell | Bytes for a cell | First bytes | Second bytes |
|---|---|---|---|
| 8 | 1 | `1800` to `1AFF` | none |
| 8 | 2 | `1800` to `1AFF` | `1C00` to `1EFF` |
| 4 | 1 | `2000` to `25FF` | none |
| 4 | 2 | `2000` to `25FF` | `2800` to `2DFF` |
| 2 | 1 | `2000` to `2BFF` | none |
| 2 | 2 | `2000` to `2BFF` | `3000` to `3BFF` |
| 1 | 1 | `2000` to `37FF` | none |
| 1 | 2, screen rows 0 to 127 | `2000` to `2FFF` | `3000` to `3FFF` |
| 1 | 2, screen rows 128 to 191 (2 rows in a cell) | `1800` to `1BFF` | `1C00` to `1FFF` |

If a plain file ends with the last colour byte, the eight kinds of mode have files of these sizes, in the order of the table: 6,912, 7,936, 9,728, 11,776, 11,264, 15,360, 14,336 and 16,384 bytes.

The rows of colour bytes are not in order from top to bottom. For a pixel row *y*, the number of the row of colour bytes has these parts, from high to low: the third of the screen (`y / 64`), the cell inside a character row, and the character row inside the third (`y / 8`, modulo 8). This is the same mixing as in the pixels. The last line of the table has no part for the third.

**Colours.** The 64 colours have two bits each for green, red and blue. Three settings of the mode change what a colour byte means:

| Bytes | Extra colours | Cell of 8 pixels | Halves of 4 pixels |
|---|---|---|---|
| 1 | no | as on the Spectrum: bits 0 to 2 ink, 3 to 5 paper, 6 bright | bits 3 to 5 ink of the left half, 0 to 2 ink of the right half, 6 bright; paper black |
| 2 | no | first byte ink, second byte paper: bits 0 to 2 colour, 6 bright | first byte ink, second byte paper, each with the left half in bits 3 to 5 and the right half in bits 0 to 2 |
| 1 | yes | bits 0 to 5 ink; paper white if bit 6 is set, or else black | bits 0 to 5 ink of the right half; ink of the left half white if bit 6 is set, or else black; paper black |
| 2 | yes | first byte ink, second byte paper, bits 0 to 5 | first byte ink of the right half, second byte ink of the left half; paper black |

Bit 7 makes the cell flash. With two bytes, bit 7 of the first makes the ink change to the paper, and bit 7 of the second makes the paper change to the ink. In a colour of 3 bits, bit 0 is blue, bit 1 red and bit 2 green. In a colour of 6 bits, bits 0 and 1 are blue, 2 and 3 red, 4 and 5 green. The ordinary Spectrum colours have only the upper bit of a pair set, the bright ones have both.

## Open questions and notes

- The mode has to be known from elsewhere: it is not in the plain file.
- The maker's summary of the modes was not read, because its folder is closed to automatic readers. The table comes from one emulator.

## Sources

- Date: [SPECTRA interface](http://www.fruitcake.plus.com/Sinclair/Spectrum/Spectra/SpectraInterface.htm)
- [SPECTRA Image Converter](http://www.fruitcake.plus.com/Sinclair/Spectrum/Spectra/SpectraInterface_Software_ImageConverter.htm)
- [SPECTRA documentation](http://www.fruitcake.plus.com/Sinclair/Spectrum/Spectra/SpectraInterface_Documentation.htm)
- [Spectra.cpp](https://github.com/charlierobson/EightyOne/blob/4de3cdb8cff0060ad03e43ae2681b0628a9c5f5d/Source/Spectra/Spectra.cpp)
