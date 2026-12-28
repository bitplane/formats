---
id: total-multimedia-ph
name: "PH video (Total Multimedia)"
also_known_as: ["PH"]
kinds: ["animation"]
extensions: ["ph"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Total Multimedia"]
first_released: "<=1991"
date_basis: "sourced limit: the date of the oldest .ph file on a disc of the maker"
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

# PH video (Total Multimedia)

Films of some multimedia CD-ROMs. The pictures use only the 128 upper colours, so the highest bit of a byte is free to tell plain pixels from runs. Changes are made in squares of 2 × 2 pixels.

## How to recognise it

The file starts with the letters `PH`, and each block starts with them again.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it. It doesn't know pictures of the kind 0xC0C1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ph.rs`: a reader

## Samples

- [SoftVideo Sampler](https://archive.org/details/cdrinc_Total_Multimedia_SoftVideo_Sampler_December_1991): 20 `.PH` files, such as [`BUFF3.PH`](https://archive.org/download/cdrinc_Total_Multimedia_SoftVideo_Sampler_December_1991/Total%20Multimedia%20SoftVideo%20Sampler%20December%201991.ISO/BUFF3.PH) (1,068,544 bytes) and [`GRT2.PH`](https://archive.org/download/cdrinc_Total_Multimedia_SoftVideo_Sampler_December_1991/Total%20Multimedia%20SoftVideo%20Sampler%20December%201991.ISO/GRT2.PH) (1,106,432)

## Original software

- [SoftVideo Sampler](https://archive.org/details/cdrinc_Total_Multimedia_SoftVideo_Sampler_December_1991), Total Multimedia, December 1991, disc image

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file has no head of its own. The size of the picture and the rate of the sound are found by looking through the first blocks.

**Block:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `PH` |
| 2 | 4 | probably the size of the block before |
| 6 | 4 | size of the data after these 16 bytes |
| 10 | 2 | unknown |
| 12 | 2 | unknown |
| 14 | 2 | number of parts |

**Part:** kind (2 bytes), size of the data (2 bytes), data. Each part starts at a multiple of 4, counted from the start of the file.

| Kind | Data |
|---|---|
| 0x1010 | start of a frame: number (4 bytes), time in 60ths of a second (4), unknown (4) |
| 0xB0B2 | colours: first one less 128 (1 byte), number (1), red, green, blue up to 63 |
| 0xC0C2 | whole picture |
| 0xC0C3 | changed picture |
| 0xC0C1 | another kind of picture, not known |
| 0xA0xx | sound with one channel, 8 bits without a sign |
| 0xA1xx | sound with two channels |

The second byte of a sound kind is the rate: 0xA8 = 8000, 0x16 = 16,000, 0x24 = 22,050, 0x32 = 32,000, 0x44 = 44,100 samples in a second.

**Picture:** 2 unknown bytes, height (2), **then** width (2), 2 unknown bytes. In a changed picture 2 more unknown bytes follow, and after them a bit for each square of 2 × 2 pixels. Each row of squares has ((width + 1) / 2 + 7) / 8 bytes, and there are (height + 1) / 2 rows. The lowest bit is the first square.

*Pixels.* They are read in pairs of bytes. A byte of 0x80 or more is a pixel. A smaller one is a run of the colour byte + 0x80, and its length less 1 is a half byte. Both bytes of a pair are read before anything is drawn. The byte with the length follows the pair: its lower half counts for this run, its upper half for the next run, which may be in the same pair or in a later one. Then a new byte is read, and so on. If a length is 0, nothing is drawn, and the rest of the pair is left out.

In a whole picture the pixels fill the rows one after another. In a changed one each square whose bit is 1 takes four of them: top left, top right, bottom left, bottom right.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [SoftVideo Sampler](https://archive.org/details/cdrinc_Total_Multimedia_SoftVideo_Sampler_December_1991): `DEMO4.PH` is dated 23 September 1991
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
