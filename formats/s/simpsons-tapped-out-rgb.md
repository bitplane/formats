---
id: simpsons-tapped-out-rgb
name: "The Simpsons: Tapped Out picture (.rgb)"
also_known_as: ["Bight Games RGB", "TSTO RGB"]
kinds: ["raster", "game graphics, sprite or bitmap font", "texture"]
extensions: ["rgb"]
mime_types: []
platforms: ["iOS", "Android"]
developers: ["EA Mobile"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# The Simpsons: Tapped Out picture (.rgb)

Pictures of the phone game The Simpsons: Tapped Out, which came out for iOS in March 2012. They hold the buildings, characters and buttons, and many of them are sheets with the frames of an animation. A second file with the ending `.bcell` or `.bsv3` says where the frames are. The endings of the pictures are the same as those of [SGI images](../s/sgi-image-file-format.md), but the layout isn't.

## How to recognise it

There is no signature. The first two bytes are 0, and the next two name the kind of pixels: 0, 0x2000, 0x4000 or 0x6000. The size of the file must fit to the width and height.

## Versions and variants

| Kind | Bits per pixel | Pixels |
|---|---|---|
| 0 | 32 | red, green, blue, opacity |
| 0x2000 | 16 | 4 bits for each colour and the opacity |
| 0x4000 | 8 | 4 bits grey and 4 bits opacity |
| 0x6000 | 16 | grey and opacity, a byte each |

## What opens it

| Program | What it does |
|---|---|
| [tstorgb](https://github.com/al1sant0s/tstorgb) | converts the pictures and their animations to PNG, WebP and other formats; it knows all four kinds |
| [tstoimg](https://github.com/schdub/tstoimg) | converts the kind 0x2000 to PNG and back |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures as if all of them were of the kind 0x2000 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tstorgb, `rgb.py`](https://github.com/al1sant0s/tstorgb/blob/f27e7f618ac5073c1f7c7b63dc54ed2e61026d40/src/tstorgb/rgb.py): the kinds of pixels
- [tstoimg, `rgbfile.cpp`](https://github.com/schdub/tstoimg/blob/4f6c9f8c8459db6ac05133b3a93e50aab7982b88/rgbfile.cpp): the header and the 16-bit pixels
- [Game Extractor, `Viewer_RGB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RGB.java): the header and the 16-bit pixels

## Samples

None recorded yet.

## Original software

- [The Simpsons: Tapped Out 1.0.0](https://archive.org/details/The_Simpsons___Tapped_Out_1.0.0_ios_4.0), iOS 4.0 and later. The list of its package names no `.rgb` file

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 |
| 2 | 2 | kind of pixels |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | pixels, top row first |

**Kind 0x2000:** each pixel is a 16-bit number: red in bits 12 to 15, green in bits 8 to 11, blue in bits 4 to 7 and opacity in bits 0 to 3. The values 0 to 15 are stretched to 0 to 255.

**Kind 0x4000:** the low half of the byte is the grey, the high half the opacity.

**Kind 0x6000:** first the grey byte, then the opacity.

In the kind 0x2000 the colours are already multiplied by the opacity, so a program has to divide them by it to get the plain colours. tstorgb does this only for that kind.

## Open questions and notes

- Game Extractor and tstoimg take the first 4 bytes as fixed or unknown; the meaning of the third and fourth byte comes from tstorgb.

## Sources

- <https://en.wikipedia.org/wiki/The_Simpsons:_Tapped_Out>
- [tstorgb, `rgb.py`](https://github.com/al1sant0s/tstorgb/blob/f27e7f618ac5073c1f7c7b63dc54ed2e61026d40/src/tstorgb/rgb.py)
- [tstoimg, `rgbfile.cpp`](https://github.com/schdub/tstoimg/blob/4f6c9f8c8459db6ac05133b3a93e50aab7982b88/rgbfile.cpp)
- [Game Extractor, `Viewer_RGB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RGB.java)
