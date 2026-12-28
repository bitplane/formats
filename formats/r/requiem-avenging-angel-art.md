---
id: requiem-avenging-angel-art
name: "Requiem: Avenging Angel ART textures"
also_known_as: ["ReqArtD3.art"]
kinds: ["texture"]
extensions: ["art"]
mime_types: []
platforms: ["Windows"]
developers: ["Cyclone Studios"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Requiem: Avenging Angel ART textures

Textures of the game Requiem: Avenging Angel, each packed on its own. A texture can have a row of frames for an animation in front of the picture.

## How to recognise it

There is no signature. The second number of 4 bytes is 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |
| [requiem-modern](https://github.com/xkaliva0/requiem-modern) | a script that writes the textures of `ReqArtD3.art` as PNG files. All commits of this repository are marked as made with AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ART_ARTTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ART_ARTTEX.java) and [`Plugin_ART`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ART.java)
- requiem-modern: [`tex_extract.py`](https://github.com/xkaliva0/requiem-modern/blob/7b5c72283bd02626800fb37442f388c6c3f6cde1/mod/tex_extract.py)

## Samples

None recorded yet.

## Original software

- [Requiem: Avenging Angel, demo](https://archive.org/details/RequiemAvengingAngel), Windows, 1999
- [Requiem: Avenging Angel 1.0](https://archive.org/details/requiem-avenging-angel-us-1999-win), Windows, 1999, North America, image of the CD
- [Requiem: Avenging Angel](https://archive.org/details/Requiem_Avenging_Angel_USA), Windows, North America
- [Requiem: Avenging Angel](https://archive.org/details/Requiem_Avenging_Angel_Europe), Windows, Europe
- [Requiem: Avenging Angel](https://archive.org/details/requiemjp), Windows, 1999, Japan
- [Requiem: Avenging Angel](https://archive.org/details/3DO_Requiem_Avenging_Angel_Win95_2000_Eng), Windows, 2000, image of the CD

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The textures follow each other. Each has 12 bytes in front: the length after unpacking, 0, and the length of the packed data, 4 bytes each. The data is packed with the method of the PKWARE Data Compression Library ("implode"). The file `ReqArtD3.dat` next to it is a table with the places of the textures; −1 means that there is none.

**After unpacking:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | width of a frame |
| 6 | 2 | height of a frame |
| 8 | 4 | width and height once more |
| 12 | 1 | number of frames, or 0 |
| 13 | 1 | not known |
| 14 | 1 | bytes for each pixel, 1 or 2 |
| 15 | 1 | not known |
| 16 | 1 | flags |
| 17 | 1 | not known |
| 18 | 1,024 | palette of 256 colours, 4 bytes each |
| 1,042 | | the frames, one after the other, then the picture |

A pixel with 2 bytes has 4 bits for each colour: blue in bits 0 to 3, green in 4 to 7, red in 8 to 11 and opacity in 12 to 15. When the flag 80 (hexadecimal) is set, it has 5 bits each: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14, and 1 bit of opacity.

## Open questions and notes

- The two readers disagree. In the palette, Game Extractor takes blue first, requiem-modern red. For 4 bits per colour Game Extractor exchanges the two bytes. It turns pictures upside down, requiem-modern doesn't. It takes the length of the packed data as 4 less than the number says.
- Game Extractor tells the kind of pixels from the byte at 16 (0 palette, 96 with 16 bits), requiem-modern from the byte at 14.

## Sources

- Maker: [the demo at archive.org](https://archive.org/details/RequiemAvengingAngel)
- Date: <https://en.wikipedia.org/wiki/Requiem:_Avenging_Angel>
- [`Viewer_ART_ARTTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ART_ARTTEX.java)
- [`Plugin_ART`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ART.java)
- [`tex_extract.py`](https://github.com/xkaliva0/requiem-modern/blob/7b5c72283bd02626800fb37442f388c6c3f6cde1/mod/tex_extract.py)
