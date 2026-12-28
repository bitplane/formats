---
id: shadowkey-ztx
name: "ZTX textures (Shadowkey)"
also_known_as: []
kinds: ["texture"]
extensions: ["ztx"]
mime_types: []
platforms: ["Nokia N-Gage"]
developers: ["Vir2L Studios"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ZTX textures (Shadowkey)

Textures in The Elder Scrolls Travels: Shadowkey, a game for the Nokia N-Gage. A file holds several pictures, packed with zlib. The palette is in a `.pal` file of the same name.

## How to recognise it

There is no signature. A zlib stream starts at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ztx-unpack.py](https://github.com/minexew/Shadowkey-RE/blob/8a09732d5f6be78e276f59a2b6c4a252c4f5b883/ztx-unpack.py) | changes the pictures to other formats |
| [ParseModels](https://github.com/uesp/uesp-shadowkey/blob/444c1a8ed09756e323ea486aa3759fdd0e73828d/ParseModels/ParseModels/ParseModels.cpp) | takes the pictures and models out as PNG and other files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`ztx-unpack.py`](https://github.com/minexew/Shadowkey-RE/blob/8a09732d5f6be78e276f59a2b6c4a252c4f5b883/ztx-unpack.py), Shadowkey-RE
- [`ParseModels.cpp`](https://github.com/uesp/uesp-shadowkey/blob/444c1a8ed09756e323ea486aa3759fdd0e73828d/ParseModels/ParseModels/ParseModels.cpp), Unofficial Elder Scrolls Pages
- [Shadowkey file formats](https://en.uesp.net/wiki/Mod:Shadowkey_File_Formats), Unofficial Elder Scrolls Pages (not checked: the site refuses automated readers)

## Samples

- `Crypt3.ztx`, `GhstPass.ztx` and others in `system/apps/6R51/CompiledMaps` of [version 0928](https://archive.org/details/Nokia_N-Gage_The_Elder_Scrolls_Travels_Shadowkey_v0928_1.0), dated 28 September 2004
- `azra.ztx` with its palette `azra.pal`, `broken1.ztx` and others in `system/apps/6r51` of [the version of 26 October 2004](https://archive.org/details/Nokia_N-Gage_The_Elder_Scrolls_Travels_Shadowkey_26.10.2004)

## Original software

- [Shadowkey](https://archive.org/details/Nokia_N-Gage_The_Elder_Scrolls_Travels_Shadowkey_v0928_1.0), Nokia N-Gage, version 0928 (1.0)
- [Shadowkey](https://archive.org/details/Nokia_N-Gage_The_Elder_Scrolls_Travels_Shadowkey_26.10.2004), Nokia N-Gage, 26 October 2004
- [Manual](https://archive.org/details/shadowkey-manual)

## Related formats

None known.

## Technical specification

From the two programs.

| Size | Contents |
|---|---|
| 4 | length of the unpacked data, little-endian |
| | zlib stream |

The unpacked data are the number of pictures (1 byte) and then the pictures one after another. A pixel is one byte, a number into the palette. The lowest row comes first. The palette has 256 colours with red, green and blue in one byte each. Red 255, green 0, blue 255 is clear.

The programs do not agree on the size. Both take 128 pixels for the width. ztx-unpack.py takes 128 for the height, ParseModels takes 32.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/The_Elder_Scrolls_Travels)
- [`ztx-unpack.py`](https://github.com/minexew/Shadowkey-RE/blob/8a09732d5f6be78e276f59a2b6c4a252c4f5b883/ztx-unpack.py)
- [`ParseModels.cpp`](https://github.com/uesp/uesp-shadowkey/blob/444c1a8ed09756e323ea486aa3759fdd0e73828d/ParseModels/ParseModels/ParseModels.cpp)
- [Shadowkey file formats](https://en.uesp.net/wiki/Mod:Shadowkey_File_Formats)
