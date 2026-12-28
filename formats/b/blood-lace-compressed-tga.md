---
id: blood-lace-compressed-tga
name: "Blood & Lace compressed TGA"
also_known_as: ["JGF5"]
kinds: ["texture"]
extensions: ["tga"]
mime_types: []
platforms: ["Windows"]
developers: ["GMM Entertainment"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bloodLaceCompressedTGA"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Blood & Lace compressed TGA

A texture from the game Blood & Lace by GMM Entertainment. The files are named `.tga` but have nothing of the TGA format.

## How to recognise it

The file starts with `JGF5` and the bytes `00 00 00 00 03 00 00 00`. The extension is `.tga`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: its source unpacks RGBA pixels; its comments leave the kind of transparency open |
| bl_unpack | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c), module `jgf5`

## Samples

- [dexvert samples: bloodLaceCompressedTGA](https://sembiance.com/fileFormatSamples/image/bloodLaceCompressedTGA/)

## Original software

- [Blood & Lace, Italian edition](https://archive.org/details/blood-lace), GMM Entertainment, 2001, for Windows
- [Blood & Lace](https://archive.org/details/BloodAndLaceGothicNovel-LivBs), March 2001, a German and Russian edition and an Italian one, with patches

None of them was opened for this page.

## Related formats

- [TGA](../t/tga.md): shares only the extension

## Technical specification

From deark's source. Numbers are little-endian, 4 bytes each. The width is at offset 12, the height at 16, the size of the pixels before packing at 20 and after it at 24. The data starts at 28 and is packed with the LH1 method, known from the LHA archiver. A pixel has 4 bytes: blue, green, red, transparency.

## Open questions and notes

None recorded yet.

## Sources

- Date: the year of the game
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [dexvert: `src/format/image/bloodLaceCompressedTGA.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bloodLaceCompressedTGA.js)
- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `GMM Entertainment JGF5 bitmap`
