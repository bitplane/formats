---
id: simcity-2000-sprites
name: "SimCity 2000 sprites"
also_known_as: ["MIFF", "SCURK"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat", "hed", "mif"]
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
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SimCity 2000 sprites

The buildings and other tiles of SimCity 2000. The Windows and the DOS version pack them in different ways. The building editor of the game, SCURK, saves changed tiles in `.mif` files, which use the Windows way.

## How to recognise it

A `.mif` file begins with `MIFF`, with `SC2K` at offset 8. The other files have no signature, only their names: `LARGE.DAT`, `SMALLMED.DAT` and `SPECIAL.DAT` on Windows, `LARGE`, `SMALL` and `OTHER` with `.HED` and `.DAT` on DOS.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [simcity-2000-stuff](https://github.com/CahootsMalone/simcity-2000-stuff) | turns the sprites of the Windows version into PNG |
| [OpenCity2k](https://github.com/OpenCity2k/OpenCity2k) | turns the sprites of the Windows version into PNG, and moving colours into GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SC2k-docs: Sprite File Specification](https://github.com/dfloer/SC2k-docs/blob/1062334f8cc63b2bd297bb8ebffaefadc6b5b4f8/sprite%20data%20spec.md): the only source for the DOS version and `.mif`
- simcity-2000-stuff: [SimCity 2000 Sprite Format](https://github.com/CahootsMalone/simcity-2000-stuff/blob/fe246a4bc4fae1e49b56724c64866776cb1746ce/docs/simcity-2000-sprite-format.md) and [`sc2k-extract-sprites.py`](https://github.com/CahootsMalone/simcity-2000-stuff/blob/fe246a4bc4fae1e49b56724c64866776cb1746ce/scripts/sc2k-extract-sprites.py)
- OpenCity2k, [`image_parse.py`](https://github.com/OpenCity2k/OpenCity2k/blob/938d7c74af54c3121e23b34d45a982bf8e32960f/image_parse.py)

## Samples

- In `SC2K_SE_WIN.ISO` of the [Special Edition](https://archive.org/details/sc2k_se_win_202503): `WIN31/DATA/LARGE.DAT` with the sprites of the Windows version, `DOS/SC2000.DAT` for DOS, and many `.MIF` files in `WIN31/SCURKART`, such as `BIGBEN.MIF`

## Original software

- [SimCity 2000 Special Edition](https://archive.org/details/sc2k_se_win_202503), Windows and DOS: the disc, with SCURK
- [SimCity 2000, demo](https://archive.org/details/Simcity2000Demo), DOS
- [SimCity 2000 Urban Renewal Kit](https://archive.org/details/001577-Simcity2000UrbanRenewalKit) (SCURK), Windows, 1994: two disks

## Related formats

None known.

## Technical specification

**Windows, list.** Number of sprites (2 bytes), then 10 bytes for each: number of the building (2), place in the file (4), height (2), width (2). These numbers have the high byte first. The place counts from the start of the file.

**Windows, pixels.** The data is a row of pieces. Each begins with a count and a kind (1 byte each):

| Kind | Meaning |
|---|---|
| 0 | nothing, filler |
| 1 | a new row begins. The count is the number of bytes that follow, up to the next row |
| 2 | end of the sprite |
| 3 | skip so many pixels |
| 4 | so many pixels follow, and a zero byte if the number is odd |

**`.mif`** is made like an IFF file: `MIFF`, length, `SC2K`, then a part `INFO` and a part `TILE`. `TILE` has its length, the number of pieces (2 bytes), and the pieces: `NAME` with a name for a building and `SHAP` with a sprite. A sprite here ends with the bytes 02 01 02 02, and the filler after an odd number of pixels can be missing.

**DOS, list** (`.HED`): 1500 entries of 8 bytes: place in the `.DAT` file (4, low byte first), height (1), width (1), 0xFFFF. An unused entry is all 0xFF.

**DOS, pixels**: a row begins with 0x10 and its length in bytes, with this byte included. Its pieces begin with their kind. 0x04 is followed by the number of pixels and the pixels. 0x0C is followed by the number of pixels to skip, a byte not known, the number of pixels, and the pixels. A byte 0 in the place of 0x10 ends the sprite.

The colours are in the palettes of the game, such as `PAL_MSTR.BMP`. Some of them move to make the picture live. According to OpenCity2k these groups of colours go round: 171-178, 179-186, 187-194, 195-198, 200-211 and 212-219. The pairs 224-225, 226-227, 228-229 and 230-231 flash.

## Open questions and notes

- The tables for `NAME` and `SHAP` in the document don't add up, so they aren't repeated here.
- The number of a building can come twice in the list. The document says that the first one counts. OpenCity2k, partly by the same author, takes the second one. simcity-2000-stuff keeps both.
- simcity-2000-stuff is independent of the document. It confirms the Windows version, and the byte order comes from it and from OpenCity2k.
- Not checked: a list of file endings gives `.sc2000` for a tile set of the game.

## Sources

- Date: <https://en.wikipedia.org/wiki/SimCity_2000>
- [`utils.py`](https://github.com/OpenCity2k/OpenCity2k/blob/938d7c74af54c3121e23b34d45a982bf8e32960f/utils.py), for the byte order
- [SC2k-docs: Sprite File Specification](https://github.com/dfloer/SC2k-docs/blob/1062334f8cc63b2bd297bb8ebffaefadc6b5b4f8/sprite%20data%20spec.md)
- [SimCity 2000 Sprite Format](https://github.com/CahootsMalone/simcity-2000-stuff/blob/fe246a4bc4fae1e49b56724c64866776cb1746ce/docs/simcity-2000-sprite-format.md)
- [`sc2k-extract-sprites.py`](https://github.com/CahootsMalone/simcity-2000-stuff/blob/fe246a4bc4fae1e49b56724c64866776cb1746ce/scripts/sc2k-extract-sprites.py)
- [`image_parse.py`](https://github.com/OpenCity2k/OpenCity2k/blob/938d7c74af54c3121e23b34d45a982bf8e32960f/image_parse.py)
