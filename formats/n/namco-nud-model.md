---
id: namco-nud-model
name: "NUD model (NDP3, NDWD, NDXR)"
also_known_as: ["NU model"]
kinds: ["3D model or scene"]
extensions: ["nud", "ndxr"]
mime_types: []
platforms: ["Xbox 360", "Wii U"]
developers: ["Bandai Namco"]
first_released: "<=2007"
date_basis: "sourced limit: the year of Ace Combat 6, which has such files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# NUD model (NDP3, NDWD, NDXR)

Meshes in games of Bandai Namco, among them Super Smash Bros. for Wii U, Pokkén Tournament, Dragon Ball Z: Burst Limit and Ace Combat 6. A list of 3D Object Converter names the Xbox 360 kind for Power Rangers Super Samurai.

## How to recognise it

Begins with `NDP3`, `NDWD` or `NDXR`, then the size of the file, 4 bytes.

## Versions and variants

| Signature | Byte order | Seen in |
|---|---|---|
| `NDP3` | high byte first | Super Smash Bros. for Wii U |
| `NDWD` | low byte first | Pokkén Tournament |
| `NDXR` | high byte first | Xbox 360: Dragon Ball Z: Burst Limit, Ace Combat 6 |

The Xbox 360 files say version 2 (0x0200). In Burst Limit many of them lie behind a table with the mark `#NUB`, and that together with the textures in a `.nux` file (mark `#NUX`).

## What opens it

| Program | What it does |
|---|---|
| [Smash Forge](https://github.com/jam1garner/Smash-Forge/blob/5021771aba6266d42ae0b6e81c0bd7a7712d7c34/Smash%20Forge/Filetypes/Models/Nuds/NUD.cs) (open source, Windows) | shows and edits `NDP3` and `NDWD` |
| [DBZ Burst Limit ModKit](https://github.com/iExplosiveRage/DBZ-Burst-Limit-ModKit/tree/dcb32c4e2904343b9f73a56be7577507a249be63) (open source) | takes `NDXR` files apart and puts them together again |
| [im@s360 viewer](https://github.com/wacchoz/imas360viewer/tree/90d23a89cdc395f9aa542896eb5bdf36c2443540) (open source) | reads NUD models of THE IDOLM@STER for Xbox 360; which signature they have was not checked |
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (closed) | lists `NDXR` |

## Documentation

- [NUX format](https://github.com/iExplosiveRage/DBZ-Burst-Limit-ModKit/blob/dcb32c4e2904343b9f73a56be7577507a249be63/docs/NUX_FORMAT.md): the Xbox 360 kind in full, checked on the game's files
- [`NUD.cs`](https://github.com/jam1garner/Smash-Forge/blob/5021771aba6266d42ae0b6e81c0bd7a7712d7c34/Smash%20Forge/Filetypes/Models/Nuds/NUD.cs) of Smash Forge
- [Template for 010 Editor](https://github.com/jam1garner/SSB4-File-Format-Documentation/blob/cfdc5725825e45f742b0e9ced24d5eb6b959e7de/nud.bt), for `NDP3`
- [Counts of the `NDXR` files in Ace Combat 6](https://github.com/ALavault/ac6-native/blob/8fb6e10734236823a4d03163bd2c642691d6cb67/reports/ndxr-structure-summary.txt)

## Samples

None recorded yet.

## Original software

- [Dragon Ball Z: Burst Limit](https://archive.org/details/dragon-ball-z-burst-limit-bles-00231.7z) (Bandai Namco, 2008, PlayStation 3), the European edition
- [Ace Combat 6: Fires of Liberation](https://archive.org/details/Acecombat6god) (Bandai Namco, 2007, Xbox 360)

None of them was opened for this page.

## Related formats

- [NUT texture package (NTP3, NTWU, NTWD, NTXR)](../n/nut-ntp3-ntwu.md): the textures that go with it

## Technical specification

The header of `NDXR`; the other kinds have the same plan:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | signature |
| 0x04 | 4 | size |
| 0x08 | 2 | version |
| 0x0A | 2 | number of meshes |
| 0x0C | 2 | 1 with a skeleton, 0 without |
| 0x0E | 2 | number of bones |
| 0x10 | 4 | where the corner numbers start, less 0x30 |
| 0x14 | 4 | size of the corner numbers |
| 0x18 | 4 | size of the points |
| 0x1C | 4 | size of the second list of points |
| 0x20 | 16 | a ball around the model: centre x, y, z and radius |

Then come a header of 0x30 bytes for each mesh and one of 0x30 bytes for each group of polygons, the materials, the corner numbers, the two lists of points, and the names. With a skeleton, places, normals and bones stand in the second list, and colours and texture places in the first. Corners are joined as strips; the bit 0x40 marks plain triangles. In strips of `NDP3` the number 0xFFFF starts a new strip.

## Open questions and notes

None recorded yet.

## Sources

- Date: [archive.org](https://archive.org/details/Acecombat6god) gives 23 October 2007 for Ace Combat 6
- [NUX format](https://github.com/iExplosiveRage/DBZ-Burst-Limit-ModKit/blob/dcb32c4e2904343b9f73a56be7577507a249be63/docs/NUX_FORMAT.md)
- [`NUD.cs`](https://github.com/jam1garner/Smash-Forge/blob/5021771aba6266d42ae0b6e81c0bd7a7712d7c34/Smash%20Forge/Filetypes/Models/Nuds/NUD.cs)
- [Template for 010 Editor](https://github.com/jam1garner/SSB4-File-Format-Documentation/blob/cfdc5725825e45f742b0e9ced24d5eb6b959e7de/nud.bt)
- [Counts of the `NDXR` files in Ace Combat 6](https://github.com/ALavault/ac6-native/blob/8fb6e10734236823a4d03163bd2c642691d6cb67/reports/ndxr-structure-summary.txt)
