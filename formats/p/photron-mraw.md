---
id: photron-mraw
name: "Photron MRAW high-speed video"
also_known_as: []
kinds: ["video", "camera raw"]
extensions: ["mraw", "cih", "cihx", "raww"]
mime_types: []
platforms: ["Windows"]
developers: ["Photron"]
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
needs: ["date", "samples", "MIME type", "second reader"]
---

# Photron MRAW high-speed video

Recordings of Photron's high-speed cameras. One file holds only the pixels of all frames. A second file with the same name and the extension `.cih` or `.cihx` describes them. The camera program can save pixels before the colours are worked out ("Bayer"), so that the user can still correct them.

## How to recognise it

The `.mraw` file has no header. Look for a `.cih` or `.cihx` file with the same name. The first is plain text with one "key : value" on a line, and the second is mainly XML with the element `<cih>`.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.raw` | one frame, 8 bits for each colour |
| `.raww` | one frame, 16 bits for each colour |
| `.mraw` | many frames in one file; the program can split it |

The current program also saves GRAW, a kind that is faster to download from the cameras that support it. How it is stored was not found.

## What opens it

| Program | What it does |
|---|---|
| [pyMRAW](https://github.com/ladisk/pyMRAW) | Python library; reads `.cih` and `.cihx` with 8, 12 or 16 bits for a pixel, grey only; writes 8 and 16 bits |
| Photron FASTCAM Viewer | the maker's program |

## Documentation

- [Photron FASTCAM Viewer Operation Manual](https://biomech.hacettepe.edu.tr/manuals/Photron_FASTCAM_Viewer_Manual_Rev2410en.pdf), version 2.41, 2005: RAW and RAWW, chapters 6.6 and 6.7; it has no MRAW
- [Photron FASTCAM Viewer User's Manual](https://techimaging.com/downloads/docs/PFV4_Users_Manual_Ver4700eng.pdf), version 4.7: how to save MRAW, RAWW and GRAW
- [pyMRAW: `pyMRAW.py`](https://github.com/ladisk/pyMRAW/blob/2b7142a956c69ad8a5fd474893920152d4862ca5/pyMRAW.py): the keys of the `.cih` file and the packing with 12 bits

## Samples

- [Three small recordings](https://github.com/ladisk/pyMRAW/tree/2b7142a956c69ad8a5fd474893920152d4862ca5/data) in pyMRAW: `.mraw` files with their `.cih` or `.cihx`

## Original software

- [Photron FASTCAM Viewer](https://photron.com/pfv/), Photron's page with the current and older versions

## Related formats

- [Phantom Cine](../p/phantom-cine.md): recordings of another maker's high-speed cameras

## Technical specification

From pyMRAW and Photron's manuals.

The frames stand one after the other without a gap. The size of a frame is width times height times the number of bits. All of these are in the `.cih` file:

| Key | Meaning |
|---|---|
| `Image Width`, `Image Height` | size in pixels |
| `Total Frame` | frames in the file |
| `Original Total Frame` | frames of the recording |
| `File Format` | such as `MRaw` or `Tiff` |
| `Color Bit` | bits for a stored pixel: 8, 12 or 16 |
| `EffectiveBit Depth` | bits that the camera really has |
| `EffectiveBit Side` | `Lower` or `Higher`: at which end of the stored pixel they stand |
| `Record Rate(fps)`, `Shutter Speed(s)` | speed of the recording |

With 12 bits, two pixels take three bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Photron FASTCAM Viewer Operation Manual](https://biomech.hacettepe.edu.tr/manuals/Photron_FASTCAM_Viewer_Manual_Rev2410en.pdf)
- [Photron FASTCAM Viewer User's Manual](https://techimaging.com/downloads/docs/PFV4_Users_Manual_Ver4700eng.pdf)
- [pyMRAW: `pyMRAW.py`](https://github.com/ladisk/pyMRAW/blob/2b7142a956c69ad8a5fd474893920152d4862ca5/pyMRAW.py)
