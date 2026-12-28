---
id: igsf-sprite
name: "IGSF sprite (Thomas and Friends)"
also_known_as: ["IGSF"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["igsf"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# IGSF sprite (Thomas and Friends)

Pictures of the children's game Thomas and Friends: Trouble on the Tracks for Windows, stored in its `.gas` archives. They have 16-bit or 8-bit pixels, an opacity mask in short codes, and most of them are packed with the RNC method.

## How to recognise it

The file starts with `IGSF`. The data at offset 36 starts with `PAK` or with `STUX`.

## Versions and variants

| Data starts with | Contents |
|---|---|
| `PAK` | everything is packed: the mask, if there is one, and the pixels |
| `STUX` | the mask is plain, and a packed part with the pixels follows |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.gas` archives and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_GAS_GAS2_IGSF_IGSF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GAS_GAS2_IGSF_IGSF.java): the header, the mask and the pixels
- [rnc_propack_source](https://github.com/lab313ru/rnc_propack_source): an open rebuild of the RNC packing program, for methods 1 and 2; it isn't about these pictures

## Samples

- Inside the archives on the British disc below, for example `Gfx/Map/Act1.gas` (728,052 bytes) and `Gfx/Credits/Credit.gas`

## Original software

- [Thomas and Friends: Trouble on the Tracks](https://archive.org/details/taftrouble), Windows, British disc of 2000, Hasbro Interactive
- [Thomas and Friends: Trouble on the Tracks](https://archive.org/details/ThomasFriendsTroubleOnTheTracks), Windows, British disc
- [Thomas and Friends: Trouble on the Tracks 1.0](https://archive.org/details/thomas-friends-trouble-tracks), Windows, 2001
- [Thomas and Friends: Trouble on the Tracks](https://archive.org/details/thomas-friends-trouble-on-the-tracks-2001-infogrames-variant), Windows, 2001, edition by Infogrames
- [Thomas and Friends: Trouble on the Tracks](https://archive.org/details/Thomas_and_Friends_Trouble_on_the_Tracks_Reissue_USA), Windows, American reissue

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first, except in the header of a packed part.

**Header (36 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IGSF` |
| 4 | 2 | 36, the length of the header |
| 6 | 8 | meaning not known |
| 14 | 2 | width |
| 16 | 2 | height |
| 18 | 2 + 2 | x and y of the origin |
| 22 | 6 | meaning not known |
| 28 | 4 | 8, meaning not known |
| 32 | 4 | length of the data |

**Packed part:** `PAK` and a byte 1 or 2, the RNC method. Except for the first three letters this is the usual RNC header, with the high byte first: length after unpacking (4), packed length (4), two checksums (2 each), leeway (1), number of chunks (1). The packed data follow.

**Unpacked data:** if they start with `STUX`, the next 4 bytes give the place of the pixel data, counted from the `S`, and the mask lies in between. Without `STUX` the pixel data start at once. In a file that starts with a plain `STUX`, the number after it is the length of the mask with these 8 bytes, and the packed part follows it; there the reader always takes 16 bits per pixel.

**Pixel data**, in one of two forms:

- 16 bits per pixel: red in the highest 5 bits, green in 6, blue in the lowest 5. There is no mark for this form; the reader takes it if the length fits to width × height × 2. If there is no mask, pixels with the value 0 are clear.
- 8 bits per pixel: a byte with the number of colours, then the colours as 16-bit numbers like those above, then the pixels. 0 stands for 256 colours, and 1 means that the picture uses the palette of the one before it.

The top row comes first.

**Mask:** codes for one row after another. A count is one byte and is used as it is, without adding anything.

| Code | Followed by | Meaning |
|---|---|---|
| `s` (0x73) | count | that many clear pixels |
| `b` (0x62) | count, then as many bytes | the opacity of each pixel |
| `c` (0x63) | count | that many pixels with an opacity taken from the row above |
| `e` (0x65) | | end of the row; the rest of it is clear |
| `x` (0x78) | | end of the mask |

## Open questions and notes

- What code `c` does exactly isn't certain. The reader takes the middle between 255 and the opacity of the pixel above, and calls this a guess. In the first row it takes the pixel to the left instead.
- A search of public code found no other reader.

## Sources

- Date: [the British disc at archive.org](https://archive.org/details/taftrouble)
- [Game Extractor, `Viewer_GAS_GAS2_IGSF_IGSF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GAS_GAS2_IGSF_IGSF.java)
- [rnc_propack_source](https://github.com/lab313ru/rnc_propack_source)
