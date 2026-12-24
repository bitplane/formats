---
id: amstrad-cpc-advanced-ocp-art-studio-window
name: "Amstrad CPC Advanced OCP Art Studio window"
also_known_as: []
kinds: ["raster"]
extensions: ["win"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: ["Oxford Computer Publishing"]
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Amstrad CPC Advanced OCP Art Studio window

Part of a picture cut out in the Advanced OCP Art Studio, a drawing program for the Amstrad CPC. The colours are in a second file.

## How to recognise it

There is no signature. The extension is `.win`, and the colours are in a `.pal` file with the same name. The last five bytes hold the size. A file may start with the 128-byte header that the computer's disk system adds.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: size at the end of the file; needs the .pal file; mode 0 only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeWin`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Advanced Art Studio](../a/advanced-art-studio.md): the program and its other formats
- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): whole screens from the same computer

## Technical specification

From RECOIL's source. The picture comes first, one row after another, packed or not. The last five bytes hold one unknown byte, the width in the finest pixels (2 bytes, low byte first, up to 640), the height (1 byte, up to 200) and one more byte. Each row takes the width divided by 8 bytes, rounded up.

A packed picture is a chain of blocks. Each begins with `MJH` and the number of unpacked bytes in it (2 bytes, low byte first). In a block, `01` is followed by a count (0 means 256) and the byte to repeat. Every other byte stands for itself.

The palette file is 239 bytes long without its disk header. It has the screen mode in its first byte and one colour in every twelfth byte from offset 3 on, as a number from 40 to 5F (hexadecimal).

## Open questions and notes

- RECOIL reads windows only for screen mode 0, with 16 colours. The program also works in other modes, by RECOIL's own remark.
- The date of about 1986 has no source. Wikipedia dates the Amstrad version of the plain Art Studio to 1986 and the Advanced one to 1987.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 6224](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6224)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeWin` and `ReadAmstradPaletteFile`
- [Wikipedia: OCP Art Studio](https://en.wikipedia.org/wiki/OCP_Art_Studio)
