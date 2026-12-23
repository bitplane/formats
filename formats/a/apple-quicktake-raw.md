---
id: apple-quicktake-raw
name: "Apple QuickTake raw"
also_known_as: []
kinds: ["camera raw"]
extensions: ["qtk"]
mime_types: []
platforms: []
developers: ["Apple", "Kodak"]
first_released: "1994"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["appleQuickTakePhoto"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Apple QuickTake raw

Photos from Apple's QuickTake cameras, sold from 1994 to 1997. The files hold the data of the camera's sensor, packed, so a program has to work out the colours.

## How to recognise it

The first four bytes are `qktk` (QuickTake 100) or `qktn` (QuickTake 150).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| QuickTake 100 | 1994 | `qktk`; its own packing | [LibRaw](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp) |
| QuickTake 150 | not found | `qktn`; packed with Kodak's RADC method | as above |
| QuickTake 200 | not found | A camera built by Fujifilm; which files it writes was not checked | [Wikipedia](https://en.wikipedia.org/wiki/Apple_QuickTake) |

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the picture: QuickTake 100, 150 and 200 |
| dcraw | separate converter |
| pfsconvert | separate converter |
| iconvert | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libraw: `src/metadata/identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)

## Samples

- [dexvert samples: appleQuickTakePhoto](https://sembiance.com/fileFormatSamples/image/appleQuickTakePhoto/)

## Original software

None recorded yet.

## Related formats

Wikipedia says the QuickTake 100 has the same sensor as the Kodak DC40.

## Technical specification

From LibRaw's source. The first four bytes choose the camera and the way the data is unpacked. The layout of the header was not summarised here.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Apple_QuickTake>
- [libraw: `src/metadata/identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)
- [dexvert: `src/format/image/appleQuickTakePhoto.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/appleQuickTakePhoto.js)
- [Wikipedia: Apple QuickTake](https://en.wikipedia.org/wiki/Apple_QuickTake)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Apple QuickTake 100 photo`, `Apple QuickTake 150 photo`
