---
id: kid-klz
name: "KID KLZ picture"
also_known_as: ["KLZ"]
kinds: ["raster"]
extensions: ["klz"]
mime_types: []
platforms: ["PlayStation 2", "PlayStation Portable"]
developers: ["KID"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# KID KLZ picture

The ending `.klz` in console visual novels from the engine of the Japanese company KID. The file is a [TIM2](../t/tim2.md) picture: in one kind packed as a whole, in the other with a compressed picture inside.

## How to recognise it

A packed file has no text at the start: its first u32, high byte first, is the unpacked size, and what comes out starts with `TIM2`. The other kind starts with `TIM2` itself and has `PNGFILE3` at 64.

## Versions and variants

| Kind | Structure |
|---|---|
| packed | blocks of up to 16,384 bytes, together one TIM2 file |
| `PNGFILE3` | TIM2 headers, a header of 124 bytes, then a PNG file or pixels packed with zlib. Several may stand one after another |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the packed kind |
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool) | turns the packed kind into PNG |
| [kidfile](https://github.com/malucard/kidfile) | decodes the kind with `PNGFILE3` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `kid.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/kid.gd): `lzh_decode`, made after the code of a game
- [GARbro, `ImageKLZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageKLZ.cs): names the tool above as the place its unpacker came from
- [kidfile, `klz.rs`](https://github.com/malucard/kidfile/blob/5e8d31ce89a42f5ae6f4007840dfd8620061359b/kidfile/src/image_formats/klz.rs): the kind with `PNGFILE3`
- [CrySirror, `t2p.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/t2p.rs): `T2P` files, which are TIM2 pictures packed with LZSS, some with a wrapped PNG

## Samples

None recorded yet.

## Original software

- [Ever17, Premium Edition](https://archive.org/details/ever-17-the-out-of-infinity-premium-edition), CyberFront, 2009, for the PlayStation Portable
- [Omoide ni Kawaru Kimi: Memories Off](https://archive.org/details/omoide-ni-kawaru-kimi-memories-off-psp), for the PlayStation Portable

None of them was opened for this page. No disc for the PlayStation 2 was found.

## Related formats

- [TIM2](../t/tim2.md): what is inside
- [KID BIP picture](../k/kid-bip.md): uses the same kind of wrapped PNG

## Technical specification

**The packed kind.** Numbers have the high byte first. A u32 with the unpacked size, then blocks. A block starts with a u16, the length of its data.

- If the length is more than 16,384, the next 16,384 bytes are plain.
- Otherwise the block is packed, and gives up to 16,384 bytes. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (0) or a copy (1). A copy is a u16: the upper 11 bits are the distance less 1, the lower 5 bits the length less 3. Copies don't reach into the block before. If a copy starts before the first byte of the block, that part of it is filled with the block's first byte.

**The kind with `PNGFILE3`.** Numbers have the low byte first. After the file header (16 bytes) and the picture header (48 bytes) of [TIM2](../t/tim2.md):

| Offset | Size | Meaning |
|---|---|---|
| 16 | 4 | size of the picture, counted from here |
| 64 | 8 | `PNGFILE3` |
| 156 | 4 | with `FXT5`: size of the pixels after unpacking |
| 164 | 4 | `GXT5`, `FXT5`, or other bytes |
| 180 | 4 | with `FXT5`: width |
| 184 | 4 | with `FXT5`: height |
| 188 | | the data |

- `GXT5`: a normal PNG file.
- `FXT5`: one byte for each pixel, packed with zlib, then a palette of 256 entries of four bytes. The entries are in the order of the PlayStation 2, where in each group of 32 the second and third eight are exchanged. Alpha values are doubled.
- other bytes: a PNG file in which red and blue are exchanged and 128 is solid.

The next picture, if there is one, follows at once.

## Open questions and notes

- GARbro and the PS2 Visual Novel Tool do not read the kind with `PNGFILE3`, and kidfile does not read the packed kind. No reader was found that says whether both come from the same version of the engine.

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `kid.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/kid.gd)
- [GARbro, `ImageKLZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageKLZ.cs)
- [kidfile, `klz.rs`](https://github.com/malucard/kidfile/blob/5e8d31ce89a42f5ae6f4007840dfd8620061359b/kidfile/src/image_formats/klz.rs)
- [CrySirror, `t2p.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/t2p.rs)
