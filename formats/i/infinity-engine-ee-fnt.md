---
id: infinity-engine-ee-fnt
name: "Infinity Engine Enhanced Edition font (FNT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "iOS", "Android"]
developers: ["Beamdog"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the first game that uses it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Infinity Engine Enhanced Edition font (FNT)

Fonts of the "Enhanced Edition" versions of Baldur's Gate, Baldur's Gate II, Icewind Dale and Planescape: Torment, before their update 2.0. Overhaul Games, a part of Beamdog, made the first of them. The file only says where each letter is. The pixels are in a `.bmp` file with the same name. One pair holds a font in several sizes.

## How to recognise it

No signature. The sizes of all parts, worked out from the head, must give the size of the file.

## Versions and variants

None recorded.

## What opens it

Only the games themselves are known to read it.

## Documentation

- [IESDP: FNT file format](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/fnt_v1.htm)

## Samples

None recorded yet.

## Original software

- [Baldur's Gate: Enhanced Edition](https://www.beamdog.com/games/baldurs-gate-enhanced/), Beamdog. It came out for Windows in November 2012 and is still sold. The font files belong to the versions before 2.0

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): the file with the pixels

## Technical specification

Numbers have the low byte first. G is the number of letters and S the number of sizes. The parts follow one another without gaps:

| Part | Size in bytes |
|---|---|
| head | 16 |
| character codes | G × 4 |
| sizes | S × 16 |
| widths | S × G × 16 |
| kerning | 8 for each entry |
| places | S × G × 14 |

**Head:** G (4 bytes), S (2), usually 1 (2), usually 1 (4), number of kerning entries (4).

**Character codes:** the Unicode number of each letter, in rising order.

**Sizes,** smallest first, four floats each: size in points, height of a line, height above the baseline, depth below it. All but the first are in pixels.

**Widths,** all letters of the first size, then those of the next. Four floats each: space to the left, step to the next letter, space above, and one that is usually 0.

**Kerning:** the code of the neighbour (4 bytes) and the change of the distance in pixels (float).

**Places,** in the same order as the widths:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | always 0, perhaps the number of a picture |
| 2 | 2 | shift up or down, with a sign |
| 4 | 2 | shift across |
| 6 | 2 | left edge in the picture |
| 8 | 2 | edge up or down in the picture, counted **from its bottom** |
| 10 | 2 | width |
| 12 | 2 | height |

**The picture** has 8 bits for a pixel (plain or with RLE8) and a grey palette that gives the opacity, or 24 bits, or 32 bits with real opacity. Black is clear.

## Open questions and notes

- It isn't known which letter a kerning entry belongs to.
- This page rests on one document. Near Infinity, a browser for these games, reads only the first number of an `.fnt` file, as the size of an older kind of font.

## Sources

- Date: <https://en.wikipedia.org/wiki/Baldur%27s_Gate:_Enhanced_Edition>, also for the developer
- Near Infinity, [`FntResource.java`](https://github.com/NearInfinityBrowser/NearInfinity/blob/50021b834e0360c6400a6a818626b50edabdd868/src/org/infinity/resource/other/FntResource.java)
- [IESDP: FNT file format](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/fnt_v1.htm)
