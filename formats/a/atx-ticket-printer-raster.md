---
id: atx-ticket-printer-raster
name: "Practical Automation ATX / ITK printer raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Practical Automation ATX-23, ATX-24, ATX-38, ITK-24i and ITK-38 printers"]
developers: ["Practical Automation"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Practical Automation ATX / ITK printer raster

Black-and-white pictures for the thermal printers of Practical Automation. The page goes line by line, each line plain or packed.

## How to recognise it

There is no fixed signature. A page starts with `1B 66` and a length of two bytes, and ends with `1B 65`.

## Versions and variants

| Printer | Dots per inch | Dots in a line |
|---|---|---|
| ATX-23 | 203 | 576 |
| ATX-24, ITK-24i | 203 | 832 |
| ATX-38, ITK-38 | 300 | 2,400 |

## What opens it

| Program | What it does |
|---|---|
| Ghostscript, devices `atx23`, `atx24`, `atx38`, `itk24i`, `itk38` | write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Ghostscript, [`gdevatx.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevatx.c): the writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Brother P-touch / QL raster](../b/brother-p-touch-raster.md): another raster for label printers

## Technical specification

Numbers of two bytes have the low byte first.

| Bytes (hex) | Meaning |
|---|---|
| `1B 66` + 2 bytes | length of the page in 1/100 inch |
| `1B 4C` + 2 bytes | go down; after n empty lines the driver sends n + 1 |
| `1B 64` + 2 bytes + data | a plain line; the number counts bytes |
| `1B 78` + 1 byte + data | a packed line; the number counts pairs of packed bytes |
| `1B 65` | end of the page |

A line has one bit for each dot, eight in a byte, and a set bit is black. It has an even number of bytes. Pairs of zero bytes at the end are left out.

**Packing**, in pairs of bytes: 80 + n (hex) and a byte v mean 2 × n bytes with the value v, with n from 1 to 127. 7F and a number n mean that n pairs of bytes follow as they are, up to 255. A packed line has at most 510 bytes.

## Open questions and notes

- The driver packs a line only when it has 50 bytes or more and gets at least half as small.
- One search found no other description.

## Sources

- Date: no source
- [`gdevatx.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevatx.c)
