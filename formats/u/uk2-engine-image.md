---
id: uk2-engine-image
name: "UK2 engine image"
also_known_as: ["PDT/5"]
kinds: ["raster"]
extensions: ["pdt", "anm"]
mime_types: []
platforms: []
developers: ["AyPio"]
first_released: "<=1996"
date_basis: "sourced; GARbro names a game of July 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["uk2EngineImage"]
opened_by: "open tool"
status: researched
needs: ["versions", "documentation"]
---

# UK2 engine image

Pictures with 16 colours from Japanese games by AyPio. GARbro names Chuushaki, from July 1996, as one of them.

## How to recognise it

The first byte is `35`, the digit 5. The extensions are `.pdt` and `.anm`.

Names other tools give it: `image:AyPio.Pdt5Format`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GARbro (C#) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: uk2EngineImage](https://sembiance.com/fileFormatSamples/image/uk2EngineImage/)

## Original software

None recorded yet.

## Related formats

- [RealLive PDT](../r/reallive-pdt-g00.md): a different format with the same extension

## Technical specification

From GARbro's source. Numbers are little-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 1 | `35` |
| 1 | 32 | 16 colours, 2 bytes each; blue is in the lowest 4 bits, then red, then green |
| 33 | 8 | left, top, right and bottom, 2 bytes each; left and right count in steps of 8 pixels. Right and bottom belong to the picture, so the width is (right − left + 1) × 8 and the height bottom − top + 1 |
| 41 | | packed pixels |

The pixels are read bit by bit, the lowest bit of a byte first, and row by row from the top. Everything outside the picture counts as colour 0.

**The guess:** from pixels that are known, the reader takes a guess for the pixel at x. "One up" and "two up" are the rows above.

1. A = the pixel one up at x + 1. If the pixel two up at x + 2 is the same as A, the guess is A.
2. B = the pixel two up at x. If B is the same as A, the guess is A.
3. C = the pixel one up at x − 1. If C is the same as B, or the pixel two up at x − 2 is the same as C, the guess is C. Otherwise it is B.

**The codes:**

| Bits | Meaning |
| --- | --- |
| `0`, then n times `0` and a `1` | entry number n (from 0) in a list of 16 colours. There is a list for each guess, at first with 0 to 15 in order. The colour that was used moves to the front of its list |
| `1 0` | the pixel is the guess |
| `1 1 0`, count | the two pixels before are repeated count + 1 times |
| `1 1 1`, count | the pixel before is repeated count + 2 times. At the start of a row this is the last pixel of the row above |

**A count:** n times `0` and a `1`. With n = 0 the count is 0. Otherwise it is 2 to the power of n, minus 1, plus a number of n + 1 bits, highest first. This gives some counts in two ways, which may be a slip, but it is what the code does.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/Legacy/AyPio/ImagePDT5.cs>
