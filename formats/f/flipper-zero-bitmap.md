---
id: flipper-zero-bitmap
name: "Flipper Zero bitmap"
also_known_as: ["BM", "Flipper Zero icon"]
kinds: ["raster image", "icon or cursor", "animation"]
extensions: ["bm"]
mime_types: []
platforms: ["Flipper Zero"]
developers: ["Flipper Devices"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# Flipper Zero bitmap

Black and white pictures for the Flipper Zero, a small device for radio and electronics. They are used for icons and for the animations of its dolphin. The file doesn't hold its own size; for animations that stands in a text file beside it.

## How to recognise it

There is no signature. The first byte is 0 or 1. A compressed file has 0 as its second byte.

## Versions and variants

- **Plain**: first byte 0
- **Compressed**: first byte 1
- **C source**: the device's build tools and some others write the same bits as C text

## What opens it

| Program | What it does |
|---|---|
| [Firmware of the Flipper Zero](https://github.com/flipperdevices/flipperzero-firmware) (Python and C) | its build tools turn PNG and other pictures into `.bm`; the device shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [icon.py](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/scripts/flipper/assets/icon.py) and [dolphin.py](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/scripts/flipper/assets/dolphin.py), the maker's own writer
- [compress.c](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/lib/toolbox/compress.c) and [animation_storage.c](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/applications/services/desktop/animations/animation_storage.c), the reader on the device
- [heatshrink_decoder.c](https://github.com/atomicobject/heatshrink/blob/7d419e1fa4830d0b919b9b6a91fe2fb786cf3280/heatshrink_decoder.c), the unpacker of heatshrink

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [XBM](../x/xbm.md): the same order of bits, as C text

## Technical specification

From the maker's own source. Numbers are little-endian.

**Plain:** a byte 0, then the pixels.

**Compressed:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 1 | 0 |
| 2 | 2 | size of the compressed data |
| 4 | | data, packed with heatshrink |

The writer takes the compressed form only when it is smaller.

**Pixels:** one bit each, 1 is black. Rows go from the top and are filled up to whole bytes. The left pixel is the lowest bit.

**Heatshrink** reads bits, highest first. After a 1 bit come 8 bits of a plain byte. After a 0 bit come 8 bits of distance and 4 bits of length, both stored one lower than they are. The distance counts back from the next byte to be written, and a copy may run into itself.

**Animations** are folders with files `frame_0.bm`, `frame_1.bm` and so on. The text file `meta.txt` gives the width, the height, the order of the frames and their speed.

## Open questions and notes

- [flipperzero_imagetool](https://github.com/csbluechip/flipperzero_imagetool) makes a different layout for its own drawing code: C text with the left pixel in the highest bit, and rows that are not filled up, so that a row can begin in the middle of a byte.

## Sources

- Date: no source
- [icon.py](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/scripts/flipper/assets/icon.py)
- [dolphin.py](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/scripts/flipper/assets/dolphin.py)
- [compress.c](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/lib/toolbox/compress.c)
- [animation_storage.c](https://github.com/flipperdevices/flipperzero-firmware/blob/17eb22ca34c9d2e31964431523ceb989e8a7322b/applications/services/desktop/animations/animation_storage.c)
- [heatshrink_decoder.c](https://github.com/atomicobject/heatshrink/blob/7d419e1fa4830d0b919b9b6a91fe2fb786cf3280/heatshrink_decoder.c)
