---
id: ssf2t-fmv
name: "Super Street Fighter II Turbo FMV"
also_known_as: ["AFMV"]
kinds: ["animation"]
extensions: ["fmv"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "samples", "original software", "software that opens it"]
---

# Super Street Fighter II Turbo FMV

The film format of the DOS version of Super Street Fighter II Turbo, used for its intro. The picture has 320 × 200 pixels and one palette of 256 colours. There is no sound in it.

## How to recognise it

The files are packed with the general packer of Rob Northen, so they start with `RNC`. The unpacked data starts with `AFMV`.

## Versions and variants

None recorded.

## What opens it

None known. ModdingWiki has the source code of a reader in C#.

## Documentation

- [ModdingWiki, Super Street Fighter II TURBO Movie Format](https://moddingwiki.shikadi.net/wiki/Super_Street_Fighter_II_TURBO_Movie_Format): a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[Pushover graphics](../p/pushover-graphics.md) and other games of the time use the same general packer.

## Technical specification

The unpacked file, numbers with the low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `AFMV` |
| 4 | 2 | number of frames |
| 6 | 1 | colour that fills the screen before the first frame |
| 7 | 768 | 256 colours: red, green, blue, 0 to 63 |
| 775 | 1 | not known |
| 776 | | frames |

Each frame changes the picture before it. It is a list of steps that go through the screen from the top left, row after row, one byte for each pixel. The top two bits of a step say what to do, and the other six bits are a count N:

| Top bits | Meaning |
|---|---|
| 00 | leave N × 4 pixels as they are |
| 01 | one byte follows. Put it into N × 4 pixels |
| 10 | N × 4 pixels follow |
| 11 | end of the frame |

There is no time for a frame in the file.

## Open questions and notes

- The page rests on the code in the wiki alone. A search of public code found no second reader.

## Sources

- Date: no source
- [ModdingWiki, Super Street Fighter II TURBO Movie Format](https://moddingwiki.shikadi.net/wiki/Super_Street_Fighter_II_TURBO_Movie_Format)
