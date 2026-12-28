---
id: nut-ntp3-ntwu
name: "NUT texture package (NTP3, NTWU, NTWD, NTXR)"
also_known_as: []
kinds: ["texture"]
extensions: ["nut", "ntxr"]
mime_types: []
platforms: ["PlayStation 3", "Wii U", "Xbox 360"]
developers: ["Namco"]
first_released: "<=2008"
date_basis: "sourced limit: the year of Dragon Ball Z: Burst Limit"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# NUT texture package (NTP3, NTWU, NTWD, NTXR)

A package of textures. The best known files are from Super Smash Bros. for Wii U. The signature says where the pixels come from: `NTWU` has the tiles of the Wii U, `NTP3` and `NTWD` have plain rows and blocks as in DDS. `NTXR` is the kind of the Xbox 360.

## How to recognise it

Begins with the text `NTP3`, `NTWU`, `NTWD` or `NTXR`. Each picture has the texts `eXt` and `GIDX` in its header.

## Versions and variants

| Signature | Kind |
|---|---|
| `NTP3` | plain pixels, high byte first |
| `NTWU` | Wii U, pixels in tiles |
| `NTWD` | plain pixels, low byte first |
| `NTXR` | Xbox 360: Dragon Ball Z: Burst Limit, THE IDOLM@STER |

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows and exports the textures |
| [Smash Forge](https://github.com/jam1garner/Smash-Forge) (Windows) | shows, exports and replaces the textures |
| [DBZ Burst Limit ModKit](https://github.com/iExplosiveRage/DBZ-Burst-Limit-ModKit/tree/dcb32c4e2904343b9f73a56be7577507a249be63) | reads and writes `NTXR` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Smash Forge, [`NUT.cs`](https://github.com/jam1garner/Smash-Forge/blob/5021771aba6266d42ae0b6e81c0bd7a7712d7c34/Smash%20Forge/Filetypes/Textures/NUT.cs)
- Switch Toolbox, [`NUT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/NUT.cs)
- [Template for 010 Editor](https://github.com/jam1garner/SSB4-File-Format-Documentation/blob/cfdc5725825e45f742b0e9ced24d5eb6b959e7de/nut.bt)
- [NUX format](https://github.com/iExplosiveRage/DBZ-Burst-Limit-ModKit/blob/dcb32c4e2904343b9f73a56be7577507a249be63/docs/NUX_FORMAT.md): `NTXR` in Dragon Ball Z: Burst Limit

## Samples

None recorded yet.

## Original software

Games that have such files, by the programs above:

- [Super Smash Bros. for Wii U](https://archive.org/details/super-smash-bros.-for-wii-u-0005000010144-f-00_20251127), Wii U, 2014
- [Dragon Ball Z: Burst Limit](https://archive.org/details/dragon-ball-z-burst-limit-bles-00231.7z), PlayStation 3, 2008; the program above is for `NTXR`, the kind of the Xbox 360

## Related formats

- [Namco texture for the GameCube](../n/namco-nutc.md): the older kind, with the signature `NUTC`
- [GTX (Wii U)](../w/wii-u-gtx.md): the description of a texture that `NTWU` holds
- [NUD model](../n/namco-nud-model.md): the models that go with it
- [NUTEXB texture](../n/nutexb.md): the format of the next Smash Bros. game

## Technical specification

The high byte comes first, but in `NTWD` the low byte.

The header has 16 bytes: signature, version (2 bytes), number of pictures (2 bytes) and 8 unused bytes. Then comes a header for each picture. Places in it count from its own start.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | size of everything, header included |
| 0x04 | 4 | size of the palette (old versions) |
| 0x08 | 4 | size of the pixels |
| 0x0C | 2 | size of this header |
| 0x0E | 2 | number of colours (old versions) |
| 0x10 | 1 | old format |
| 0x11 | 1 | number of mipmaps, the full picture included |
| 0x12 | 1 | format of the palette (old versions) |
| 0x13 | 1 | format |
| 0x14 | 2 | width |
| 0x16 | 2 | height |
| 0x18 | 4 | not known |
| 0x1C | 4 | flags. A cube has the bits 0x200 and 0xFC00, as in DDS |
| 0x20 | 4 | where the pixels are |
| 0x24 | 4 | where the mipmaps are (`NTWU`) |
| 0x28 | 4 | where the description for the graphics chip is (`NTWU`) |
| 0x2C | 4 | not known |
| 0x30 | 16 | only for a cube: size of one side, twice, and 8 unused bytes |

If there is more than one mipmap, their sizes follow, 4 bytes for each. In `NTWU` the first number is the size of all full pictures and the second the size of all mipmaps. The header is then filled up to a multiple of 16. At its end stand `eXt` with a zero and the numbers 32, 16 and 0, then `GIDX`, the number 16, a number that names the texture, and a zero.

If the version is lower than 0x0200 and the file isn't `NTWU`, the place at 0x20 isn't used: the pixels come right after the header. With a cube, all mipmaps of the first side come before the second side.

| Format | Pixels |
|---|---|
| 0, 1, 2 | DXT1, DXT3, DXT5 |
| 8 | 16 bits |
| 12 | 16 bits for each of red, green, blue and alpha |
| 14, 17 | 32 bits: alpha, red, green, blue |
| 16 | 32 bits |
| 21, 22 | BC4, BC5 |

`NTXR` in Dragon Ball Z: Burst Limit has version 0x0100 and the same plan. The high byte comes first. The formats 0, 1 and 2 are DXT1, DXT3 and DXT5, in plain order. The pixels are kept as 16-bit numbers with the high byte first, so each pair of bytes must be swapped to get the usual DXT data.

## Open questions and notes

- The readers don't agree on format 8 (5, 6, 5 in Smash Forge and 5, 5, 5, 1 in Switch Toolbox) or on the order of the parts in 14, 16 and 17. The order in the table is that of Smash Forge. Switch Toolbox takes all three as red, green, blue, alpha.
- In versions below 0x0200 Smash Forge finds the next header after the pixels. Switch Toolbox always looks right after the header, which fits only the newer versions.

## Sources

- Date: [Wikipedia: Dragon Ball Z: Burst Limit](https://en.wikipedia.org/wiki/Dragon_Ball_Z:_Burst_Limit)
- [`NUT.cs`](https://github.com/jam1garner/Smash-Forge/blob/5021771aba6266d42ae0b6e81c0bd7a7712d7c34/Smash%20Forge/Filetypes/Textures/NUT.cs)
- [`NUT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/NUT.cs)
- [Template for 010 Editor](https://github.com/jam1garner/SSB4-File-Format-Documentation/blob/cfdc5725825e45f742b0e9ced24d5eb6b959e7de/nut.bt)
- [NUX format](https://github.com/iExplosiveRage/DBZ-Burst-Limit-ModKit/blob/dcb32c4e2904343b9f73a56be7577507a249be63/docs/NUX_FORMAT.md)
- Developer: the second `NUT.cs`, which calls the format "Namco Universal Texture Container"
