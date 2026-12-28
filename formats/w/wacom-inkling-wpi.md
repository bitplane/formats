---
id: wacom-inkling-wpi
name: "Wacom Inkling sketch (WPI)"
also_known_as: ["Inkling sketch", "ELI"]
kinds: ["vector"]
extensions: ["wpi", "eli"]
mime_types: []
platforms: []
developers: ["Wacom"]
first_released: ">=2011"
date_basis: "sourced limit: [Wikipedia on Wacom](https://en.wikipedia.org/wiki/Wacom), which cites news of the Inkling pen of 30 August 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "platform", "original software"]
---

# Wacom Inkling sketch (WPI)

Pen strokes from the Inkling, a ballpoint pen by Wacom with a small receiver that recorded what was drawn on ordinary paper. The file keeps place, tilt, pressure and time, in layers.

## How to recognise it

Binary. The header is 2,059 bytes long in the files that were looked at. After it, blocks start with the byte `F1`, then their length.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [InklingReader](https://github.com/roelj/inklingreader/tree/44026d82e494b8068ebd8be377516053487cc2c6) (open) | shows and joins files, and saves them as SVG, PDF, PNG or JSON; also works as an extension for Inkscape |
| [wpi2svg](https://github.com/godsic/wpi2svg/tree/bc476e78b9fe0f16bbc142df2a847db260b53530) (Go, open) | turns a file into SVG |
| [inklonvert](https://github.com/n8willis/inklonvert/tree/9c4e9d6c9b46160872e8a17eb611b59a7795d264) (open) | keeps two older open programs by Herbert Ellebruch, a converter and one that reads handwriting |
| [libdpen](https://github.com/bakercp/libdpen/tree/5efb0bb70a9f9f8fb713a104bd314fd394494b30) (C++, open) | reads `.wpi` and `.eli` |

## Documentation

- [ELI and WPI file specification](https://github.com/bakercp/libdpen/blob/5efb0bb70a9f9f8fb713a104bd314fd394494b30/docs/ELI_FileSpec.md) by Christopher Baker: unofficial, worked out from files
- [inklonvert](https://github.com/n8willis/inklonvert/tree/9c4e9d6c9b46160872e8a17eb611b59a7795d264): also has a guide to the format

## Samples

- [inklonvert](https://github.com/n8willis/inklonvert/tree/9c4e9d6c9b46160872e8a17eb611b59a7795d264): two `.WPI` files in the folder `examples`

## Original software

None found. In December 2026 archive.org was searched for "Inkling" with Wacom and "Inkling Sketch Manager". The [product page of 2012](https://web.archive.org/web/20120513092943/http://www.wacom.com/en/Products/Inkling) says that the program, Inkling Sketch Manager, came on the receiver of the pen. The [page for drivers](https://web.archive.org/web/20120513092943/http://www.wacom.com/en/CustomerCare/Drivers.aspx) of that year lists Inkling, but no saved file was found. The maker's support site has nothing on it today.

## Related formats

- [WALTOP Digital Ink Pad page](../w/waltop-digital-ink-top.md): strokes from another digital pen
- [Ink Markup Language (InkML)](../i/inkml.md) and [Ink Serialized Format (ISF)](../i/ink-serialized-format.md): general formats for pen strokes

## Technical specification

| Bytes | Meaning |
|---|---|
| `F1 03 80` | a new layer |
| `F1 03 01` | the pen goes down |
| `F1 03 00` | the pen goes up |

- Points come in groups: place, pressure and tilt. Numbers for the place are 16 bits, high byte first.
- The pen gives about 200 points a second and 1,024 steps of pressure.

## Open questions and notes

- The author calls his description incomplete. The meaning of the header is mostly unknown.

## Sources

- [ELI and WPI file specification](https://github.com/bakercp/libdpen/blob/5efb0bb70a9f9f8fb713a104bd314fd394494b30/docs/ELI_FileSpec.md)
- [inklonvert](https://github.com/n8willis/inklonvert/tree/9c4e9d6c9b46160872e8a17eb611b59a7795d264)
