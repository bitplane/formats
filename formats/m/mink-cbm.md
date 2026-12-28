---
id: mink-cbm
name: "Mink CBM picture"
also_known_as: ["CBM"]
kinds: ["raster"]
extensions: ["cbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Mink"]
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
needs: ["date", "samples", "original software"]
---

# Mink CBM picture

A picture with 24 or 32 bits per pixel from the visual novel maker Mink. It is packed in short runs, and values that share their upper half take only half a byte each.

## How to recognise it

There is no signature. The first 2 bytes hold 3 or 4, and the number at offset 6 is the length of the file less 10.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [`cbm2png.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/mink/%E5%88%BB%E9%9F%B3%E8%89%B2/cbm2png.py) | turns it into a PNG picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`cbm2png.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/mink/%E5%88%BB%E9%9F%B3%E8%89%B2/cbm2png.py) from the VisualNoveltools: header and packing, worked out from the code of the game program

## Samples

None recorded yet.

## Original software

- [Mission of Murder, trial](https://web.archive.org/web/20030206194740/http://www.mink.co.jp:80/lineup/mm/mission_of_murder.exe) (Mink, Windows): from the maker's site, saved in February 2003
- [Izayoi, trial](https://web.archive.org/web/20040805073313/http://www.mink.co.jp:80/lineup/izayoi/izayoi_taiken_hontai.EXE) (Mink, Windows): from the maker's site, saved in August 2004
- [Danger Angel](https://archive.org/details/danger-angel) (Mink, 2003, Windows). Changed copy: patched and made to run without installing; no unchanged copy was found

These are games for adults. Whether they have pictures of this kind isn't known. None of them was opened for this page.

## Related formats

- [KeroQ CBM picture](../k/keroq-cbm.md): another format with this ending
- [Mink packed bitmap](../m/mink-packed-bmp.md), [Mink DAT picture](../m/mink-dat-picture.md), [Mink GDF picture](../m/mink-gdf.md), [Mink FC picture](../m/mink-fc.md), [Mink FD and FE picture](../m/mink-fd.md): other formats of this maker

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of channels, 3 or 4 |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 4 | length of the packed data |
| 10 | | the packed data |

The channels follow one another: all blue values, all green, all red, then the opacity if there are 4. In each channel the bottom row comes first.

**Packing.** Each row is packed for itself. A piece starts with a value and a control byte. The value is written once. Then:

- Control 128 or more: the value is repeated (control − 128) more times.
- Control up to 127: that many more values follow in half bytes, the upper half first. Each half byte is the lower half of a value; the upper half is that of the first value of the piece. With an odd count the last half byte isn't used.

## Open questions and notes

- A search found no other reader of this kind.

## Sources

- Date: no source
- [`cbm2png.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/mink/%E5%88%BB%E9%9F%B3%E8%89%B2/cbm2png.py)
