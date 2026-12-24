---
id: dragon-pmode-screen
name: "Dragon PMODE 3 and PMODE 4 screens"
also_known_as: ["PM3", "PM4"]
kinds: ["raster image"]
extensions: ["pm3", "pm4"]
mime_types: []
platforms: ["Dragon 32", "Dragon 64"]
developers: []
first_released: "<=2011"
date_basis: "sourced limit: the forum thread with the tools is from January 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader", "mime type"]
---

# Dragon PMODE 3 and PMODE 4 screens

Bare copies of the graphics screen of the Dragon 32 and 64, made on a PC from ordinary pictures. PMODE 4 has two colours and PMODE 3 has four.

## How to recognise it

There is no signature. Both files are exactly 6,144 bytes long.

## Versions and variants

| Ending | Size | Colours | Pixels in a byte |
|---|---|---|---|
| `.pm4` | 256 x 192 | 2 | 8 |
| `.pm3` | 128 x 192 | 4 | 4 |

## What opens it

| Program | What it does |
|---|---|
| Raw2PMODE4 and Raw2PMODE3 | Make the files from raw pictures on Windows. The guide below offers them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Importing images into the Dragon](https://archive.worldofdragon.org/index.php?title=Importing_images_into_the_Dragon), a guide on the World of Dragon wiki.
- [The forum thread](https://archive.worldofdragon.org/phpBB3/viewtopic.php?t=381) in which the tools were first shown.

## Samples

None recorded yet.

## Original software

Raw2PMODE4 and Raw2PMODE3, small programs by a member of the World of Dragon forum.

## Related formats

- [TRS-80 Color Computer CLP / MAX / P11](../t/trs-80-color-computer-clp-max-p11.md) holds screens of the Tandy Color Computer, a close relative of the Dragon, with a short header.

## Technical specification

There is no header. The rows follow one another without padding, 32 bytes for each of the 192 rows.

The tools start from a raw picture with one byte for each pixel: 49,152 bytes for PMODE 4 and 24,576 bytes for PMODE 3. They pack eight or four pixels into a byte.

A PMODE 3 screen has one of two sets of colours, and the file doesn't say which.

| Number in the raw picture | First set | Second set |
|---|---|---|
| 0 | blue | magenta |
| 1 | green | cyan |
| 2 | yellow | orange |
| 3 | red | white |

On the Dragon the bytes go to address 1536, where the graphics screen begins. The guide turns them into a tape file for this, which `CLOADM` can load.

## Open questions and notes

- The guide doesn't give the order of the pixels in a byte. The Color Computer's files have the leftmost pixel in the highest bits.
- The colour numbers above are those of the palettes for the raw picture. Whether the PMODE 3 tool changes them when it packs the pixels is not known.
- The programs themselves were not opened.

## Sources

- [Importing images into the Dragon](https://archive.worldofdragon.org/index.php?title=Importing_images_into_the_Dragon)
- [The forum thread](https://archive.worldofdragon.org/phpBB3/viewtopic.php?t=381)
