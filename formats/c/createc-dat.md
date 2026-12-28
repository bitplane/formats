---
id: createc-dat
name: "Createc DAT"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Createc"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the copyright in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Createc DAT

Pictures from the scanning tunnelling microscopes of Createc. A long text with the settings comes first, then one picture for each channel, in the newer files packed with zlib.

## How to recognise it

The file starts with `[Parameter]`, `[Paramet32]` or `[Paramco32]`, followed by a carriage return and a line feed. The extension is `.dat`.

## Versions and variants

| First line | Pixels |
|---|---|
| `[Parameter]` | 16-bit whole numbers |
| `[Paramet32]` | 32-bit floating point |
| `[Paramco32]` | 32-bit floating point, packed with zlib |

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [ppafm](https://github.com/Probe-Particle/ppafm/blob/f37a09bb4fcab8e2e2ac8c36dd3f2d9d901abd06/ppafm/file_dat.py) | reads |
| [Gxsm](https://github.com/pyzahl/Gxsm4/blob/3539ea3251f82220d974cdf301f68252cdbb2b86/plug-ins/scan/gmeyer_im_export.cpp) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [createc.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/createc.c), Gwyddion's reader, in a copy of its source on GitHub
- [file_dat.py](https://github.com/Probe-Particle/ppafm/blob/f37a09bb4fcab8e2e2ac8c36dd3f2d9d901abd06/ppafm/file_dat.py), the reader of ppafm
- [gmeyer_im_export.cpp](https://github.com/pyzahl/Gxsm4/blob/3539ea3251f82220d974cdf301f68252cdbb2b86/plug-ins/scan/gmeyer_im_export.cpp), the reader and writer of Gxsm

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, without a result. The [site of the maker](https://www.createc.de/LT-STMAFM/) describes its program for the microscopes, but its downloads don't have it.

## Related formats

None known.

## Technical specification

From the sources of the three programs. Numbers are little-endian.

**Header**: 16384 bytes of text with lines of the form `key=value`. A key often has two names, with ` / ` between them:

| Key | Contents |
|---|---|
| `Num.X / Num.X`, `Num.Y / Num.Y` | width and height in pixels |
| `Channels / Channels` | number of pictures |
| `Channelselectval / Channelselectval` | which channels there are, as bits: 1 height, 2 current |
| `Delta X / Delta X [Dac]` | distance of two pixels, in steps of the converter |
| `GainX / GainX` | gain |
| `Xpiezoconst`, `YPiezoconst`, `ZPiezoconst` | piezo factors |
| `DAC-Type` | number of bits of the converter |
| `Dacto[A]z` | factor from values to ångström |
| `Length x[A]` | width of the area in ångström |

The width in ångström is pixels × delta × 20 / 2^bits × gain × piezo factor.

**Pixels**: the channels follow one after the other, width × height values each.

| First line | Start of the pixels |
|---|---|
| `[Parameter]` | 16386 |
| `[Paramet32]` | 16388 |
| `[Paramco32]` | the zlib stream starts at 16384. After unpacking, the first 4 bytes are not used |

## Open questions and notes

The readers do not agree on small points. For `[Parameter]` files, Gxsm starts at 16388 instead of 16386. For packed files, Gxsm does not leave out the first 4 bytes, but Gwyddion and ppafm do. ppafm also says that there can be more values after the last picture.

## Sources

- Date: [createc.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/createc.c)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [file_dat.py](https://github.com/Probe-Particle/ppafm/blob/f37a09bb4fcab8e2e2ac8c36dd3f2d9d901abd06/ppafm/file_dat.py)
- [gmeyer_im_export.cpp](https://github.com/pyzahl/Gxsm4/blob/3539ea3251f82220d974cdf301f68252cdbb2b86/plug-ins/scan/gmeyer_im_export.cpp)
