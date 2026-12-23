---
id: mitsubishi-dj-1000-raw
name: "Mitsubishi DJ-1000 raw"
also_known_as: ["DJ-1", "UMAX PhotoRun"]
kinds: ["camera raw"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Mitsubishi Electric"]
first_released: "1997"
date_basis: "sourced; the camera was announced on 16 June 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Mitsubishi DJ-1000 raw

Raw pictures from the Mitsubishi DJ-1000, a small digital camera of 1997. It was sold in Japan as the DJ-1. UMAX also sold it, with the program PhotoRun.

## How to recognise it

Files are exactly 131,072 bytes long and have `C4 B2 E3 22` at offset 128,512 (`0x1F600`). The extension is `.dat`, which many other formats use too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [dj1000-converter-lib](https://github.com/oleyb/dj1000-converter-lib) (C++) | converts to BMP just as the maker's program does, or in a newer way with DNG output |
| PhotoRun | the original program for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it. The converter's author says that it was compared with the original program.

## Documentation

- [Reverse-engineering notes](https://github.com/oleyb/dj1000-converter-lib/blob/main/docs/reverse-engineering.md), by the converter's author
- [Mitsubishi DJ-1000](https://www.digitalkameramuseum.de/en/cameras/item/mitsubishi-dj-1000), Digitalkamera Museum

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 128,512 | raw values from the sensor |
| 128,512 | 13 | the four signature bytes, then settings |

The original program makes pictures of 320×240 or 504×378 pixels from this.

## Open questions and notes

None recorded yet.

## Sources

- <https://github.com/oleyb/dj1000-converter-lib>
- Date: [Digitalkamera Museum](https://www.digitalkameramuseum.de/en/cameras/item/mitsubishi-dj-1000)
- [Reverse-engineering notes](https://github.com/oleyb/dj1000-converter-lib/blob/main/docs/reverse-engineering.md)
