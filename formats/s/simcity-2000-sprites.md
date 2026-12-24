---
id: simcity-2000-sprites
name: "SimCity 2000 sprites"
also_known_as: ["MIFF", "SCURK"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat hed mif"]
mime_types: []
platforms: ["Windows", "DOS"]
developers: ["Maxis"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# SimCity 2000 sprites

The buildings and other tiles of SimCity 2000. The Windows and the DOS version pack them in different ways. The building editor of the game, SCURK, saves changed tiles in `.mif` files, which use the Windows way.

## How to recognise it

A `.mif` file begins with `MIFF`, with `SC2K` at offset 8. The other files have no signature, only their names: `LARGE.DAT`, `SMALLMED.DAT` and `SPECIAL.DAT` on Windows, `LARGE`, `SMALL` and `OTHER` with `.HED` and `.DAT` on DOS.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [SC2k-docs: Sprite File Specification](https://github.com/dfloer/SC2k-docs/blob/1062334f8cc63b2bd297bb8ebffaefadc6b5b4f8/sprite%20data%20spec.md): the only source

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Windows, list.** Number of sprites (2 bytes), then 10 bytes for each: number of the building (2), place in the file (4), height (2), width (2). A number that comes twice counts only the first time.

**Windows, pixels.** The data is a row of pieces. Each begins with a count and a kind (1 byte each):

| Kind | Meaning |
|---|---|
| 0 | nothing, filler |
| 1 | a new row begins. The count is the number of bytes to the next one |
| 2 | end of the sprite |
| 3 | skip so many pixels |
| 4 | so many pixels follow, and a zero byte if the number is odd |

**`.mif`** is made like an IFF file: `MIFF`, length, `SC2K`, then a part `INFO` and a part `TILE`. `TILE` has its length, the number of pieces (2 bytes), and the pieces: `NAME` with a name for a building and `SHAP` with a sprite. A sprite here ends with the bytes 02 01 02 02, and the filler after an odd number of pixels can be missing.

**DOS, list** (`.HED`): 1500 entries of 8 bytes: place in the `.DAT` file (4, low byte first), height (1), width (1), 0xFFFF. An unused entry is all 0xFF.

**DOS, pixels**: a row begins with 0x10 and its length in bytes, with this byte included. Its pieces begin with their kind. 0x04 is followed by the number of pixels and the pixels. 0x0C is followed by the number of pixels to skip, a byte not known, the number of pixels, and the pixels. A byte 0 in the place of 0x10 ends the sprite.

The colours are in the palettes of the game, such as `PAL_MSTR.BMP`. Some of them move to make the picture live.

## Open questions and notes

- The tables for `NAME` and `SHAP` in the document don't add up, so they aren't repeated here.
- The document doesn't give the byte order of the list for Windows.

## Sources

- Date: <https://en.wikipedia.org/wiki/SimCity_2000>
- [SC2k-docs: Sprite File Specification](https://github.com/dfloer/SC2k-docs/blob/1062334f8cc63b2bd297bb8ebffaefadc6b5b4f8/sprite%20data%20spec.md)
