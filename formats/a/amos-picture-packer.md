---
id: amos-picture-packer
name: "AMOS Picture Packer"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bin"]
mime_types: []
platforms: ["Amiga"]
developers: ["François Lionet", "Europress Software"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amosPicturePacker"]
opened_by: "open tool"
status: researched
needs: []
---

# AMOS Picture Packer

A packed picture from AMOS BASIC on the Amiga, saved without the header that AMOS puts on its data banks. The picture data is the same as in [AMOS Picture Bank](../a/amos-picture-bank.md).

## How to recognise it

The file starts with a screen header, `12 03 19 90`, or directly with a picture header, `06 07 19 63`. The second is also how [STOS packed screens](../s/stos-packed-screen.md) start. The extension `.bin` is dexvert's.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| With a screen header | not found | Holds the colours | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c) |
| Without one | not found | No colours; a program has to guess them or show grey | [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c) |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| deark | decodes the picture: unpacks picture banks; odd plane counts refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [deark: `modules/abk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c)

## Samples

- [dexvert samples: amosPicturePacker](https://sembiance.com/fileFormatSamples/image/amosPicturePacker/)

## Original software

None recorded yet.

## Related formats

- [AMOS Picture Bank](../a/amos-picture-bank.md): the same data with a bank header
- [STOS packed screen](../s/stos-packed-screen.md): similar packing on the Atari ST

## Technical specification

See [AMOS Picture Bank](../a/amos-picture-bank.md): the same screen and picture headers, without the first 20 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: AMOS](https://en.wikipedia.org/wiki/AMOS_(programming_language)) (the year AMOS came out)
- [dexvert: `src/format/image/amosPicturePacker.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/amosPicturePacker.js)
- [deark: `modules/abk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/abk.c)
