---
id: tektronix-4693d
name: "Tektronix 4693D printer raster"
also_known_as: ["Tektronix 4693D colour printer data"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Tektronix"]
first_released: "<=1987"
date_basis: "sourced limit: the user manual of the printer, September 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "software that opens it", "second reader"]
---

# Tektronix 4693D printer raster

Print data of the Tektronix 4693D colour printer: a header of 22 bytes and then the pixels, with 2, 4 or 8 bits for each colour.

## How to recognise it

The first two bytes are `14 D4` (hex). Bytes 19 and 20 are `95 81`, and byte 22 is `02`.

## Versions and variants

| Code | Bits per pixel |
|---|---|
| CB | 8, of which 6 are used |
| CC | 16, of which 12 are used |
| CD | 24 |

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdev4693.c) | writes it (devices `t4693d2`, `t4693d4` and `t4693d8`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdev4693.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdev4693.c): the driver, from Washington State University
- [4693D Color Image Printer, user manual](https://archive.org/details/070-6467-00), first printed in September 1987: about using the printer, not about the data

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Tektronix 4695 and 4696 printer raster](../t/tektronix-4695.md): an older Tektronix colour printer
- [Mitsubishi S340-10 printer raster](../m/mitsubishi-s340-10-printer-raster.md): another colour printer for pictures

## Technical specification

From Ghostscript's driver. No second reader was found.

| Byte | Value (hex) | Meaning |
|---|---|---|
| 0 | 14 | start of the command |
| 1 | D4 | C0 plus the length, 20 |
| 2 | C0 + n | width, upper 6 bits |
| 3 | 80 + n | width, lower 6 bits |
| 4–5 | | height, in the same way |
| 6 | C1 | handshake |
| 7 | C0 | number of prints: as set on the printer |
| 8 | C0 | pixel shape: as set on the printer |
| 9 | CB, CC or CD | bits per pixel |
| 10 | C1 | order of the pixel data |
| 11 | C3 | enlarge to the full size, with smoothing |
| 12 | C3 | full range of colours |
| 13–15 | C0 | colour conversion, colour changes, black and white swap: as set on the printer |
| 16 | C3 | upright and in the middle |
| 17 | C9 | default paper |
| 18 | 95 | not explained |
| 19 | 81 | not explained |
| 20 | 80 + n | checksum: lower 7 bits of the sum of the header bytes before it |
| 21 | 02 | end of the header |

The pixels follow in rows from the top. A pixel is one byte `00rrggbb`, or two bytes `0000rrrr ggggbbbb`, or three bytes for red, green and blue. A byte `02` ends each row and a byte `01` ends the page.

## Open questions and notes

- The driver swaps the two bytes of a 16-bit pixel on some computers. The order given here is the one its comments ask for. It was not tested.

## Sources

- [gdev4693.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdev4693.c)
- Date: [4693D Color Image Printer, user manual](https://archive.org/details/070-6467-00)
