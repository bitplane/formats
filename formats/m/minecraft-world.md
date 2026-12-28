---
id: minecraft-world
name: "Minecraft world (McRegion and Anvil)"
also_known_as: ["Region file", "Anvil", "McRegion", "MCA", "MCR"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["mca", "mcr", "dat"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Mojang", "Ryan Hitchman"]
first_released: "2011"
date_basis: "region files came with Beta 1.3, announced on 16 February 2011, [Minecraft Save File Format in Beta 1.3](http://web.archive.org/web/2011id_/http://www.mojang.com/2011/02/16/minecraft-save-file-format-in-beta-1-3/)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Minecraft world (McRegion and Anvil)

A world of the game Minecraft, in the edition for computers that is written in Java. It is a folder. `level.dat` describes the world, and the region files hold the blocks the land is made of. A region covers 512 by 512 blocks and is cut into 32 by 32 chunks, each a column of 16 by 16 blocks.

The first region format, McRegion, was designed by Ryan Hitchman, known as Scaevolus, and taken over by Mojang with small changes. Anvil followed in 2012: the same container with a new order of the blocks inside.

## How to recognise it

- The folder holds `level.dat` and a folder `region` with files named `r.X.Z.mca` or `r.X.Z.mcr`. X and Z are whole numbers and can be negative.
- A region file has no signature. Its length is a multiple of 4096, and it starts with two tables of 4096 bytes. In each used entry of the first table the upper three bytes are 2 or more.
- `level.dat` is packed with gzip, `1F 8B`. The value `version` in it is 19132 for McRegion and 19133 for Anvil.

## Versions and variants

| Form | Files | Since |
|---|---|---|
| one file per chunk | - | before Beta 1.3 |
| McRegion | `.mcr` | Beta 1.3, 2011 |
| Anvil | `.mca` | Minecraft 1.2, 2012 |
| Anvil with lists of blocks ("palettes") | `.mca` | number `DataVersion` in the chunk |

The nether and the end, the two other places of the game, have folders `region` of their own, inside `DIM-1` and `DIM1`. The manual of FME says that worlds of the Pocket Edition have another format; that one is not described here.

## What opens it

| Program | What it does |
|---|---|
| Minecraft | the game (closed), converts old worlds when they are opened |
| Minecraft Overviewer | draws maps of whole worlds |
| NBT (Python), NBT (Java) | libraries that read and write regions and chunks |
| FME | reads and writes Anvil worlds as point clouds (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [New Minecraft Map Format, "Anvil"](http://web.archive.org/web/2012id_/http://www.mojang.com/2012/02/new-minecraft-map-format-anvil/), Mojang, 14 February 2012 (archive copy)
- [Mojang's converter with its Java source](http://web.archive.org/web/2012id_/http://assets.minecraft.net/12w07a/Minecraft.AnvilConverter.zip), which holds a description of the region file (archive copy)
- [Named Binary Tag specification](http://web.archive.org/web/20110723210920id_/http://www.minecraft.net/docs/NBT.txt), Mojang (archive copy)
- [Minecraft Save File Format in Beta 1.3](http://web.archive.org/web/2011id_/http://www.mojang.com/2011/02/16/minecraft-save-file-format-in-beta-1-3/), Mojang (archive copy)

## Samples

- [Test files of the Python library NBT](https://github.com/twoolie/NBT/tree/69d707b4418edaaa39da4bf14066261600ed7dea/tests), among them `regiontest.mca` (not opened)

## Original software

- [Minecraft: Java Edition](https://www.minecraft.net/en-us/download) (Mojang, Windows, macOS and Linux): the maker's page with the launcher
- [Minecraft server](https://www.minecraft.net/en-us/download/server): the maker's page

None of them was opened for this page.

## Related formats

- [Minecraft map item](../m/minecraft-map-item.md): maps drawn in the game, in the folder `data` of a world
- [Minecraft 3DS texture (3DST)](../m/minecraft-3ds-3dst.md): textures of another edition

## Technical specification

All numbers have the high byte first, except where groups of bits are packed as said below.

**Region file.** The file is counted in sectors of 4096 bytes. Sector 0 says where the chunks are, sector 1 when they were last written. Each has 1024 entries of 4 bytes. The entry of chunk x, z (both 0 to 31 within the region) stands at byte 4 × (x + 32 z).

| Table | Entry |
|---|---|
| places | 3 bytes: first sector, counted from the start of the file; 1 byte: number of sectors. 0 means that there is no such chunk |
| times | seconds since 1 January 1970 |

The chunk begins at its first sector:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of what follows, with the next byte counted |
| 4 | 1 | packing: 1 gzip, 2 zlib |
| 5 | length - 1 | the chunk, a tree of named values |

Mojang's program always writes 2. A chunk can take at most 255 sectors. The region of a chunk is the chunk's number divided by 32 and rounded down, also below zero; for blocks the divisor is 512.

**Tree of named values (NBT).** Each value is a byte for its type, a name, and the content. A name is a 2-byte length and UTF-8 text. `level.dat` is one such tree in gzip.

| Type | Content |
|---|---|
| 0 | end of a group, without name and content |
| 1, 2, 3, 4 | whole number of 1, 2, 4 or 8 bytes with sign |
| 5, 6 | floating-point number of 4 or 8 bytes |
| 7 | list of bytes: 4-byte number, then the bytes |
| 8 | text: 2-byte length, then UTF-8 |
| 9 | list: type of the items, 4-byte number, then the items without type and name |
| 10 | group: named values up to a type 0 |
| 11 | list of 4-byte numbers, came with Anvil |
| 12 | list of 8-byte numbers, came later |

**Chunk in McRegion.** Within the group `Level` stand the numbers of the chunk in the whole world, `xPos` and `zPos`, and:

| Name | Contents |
|---|---|
| `Blocks` | 32,768 bytes, one per block: 16 × 16 columns of 128 blocks |
| `Data` | 4 bits per block with further details of the block |
| `SkyLight`, `BlockLight` | 4 bits per block, brightness |
| `HeightMap` | heights of the columns, a list of bytes |
| `Entities`, `TileEntities`, `TileTicks` | lists of groups, one for each creature, special block or pending change |
| `LastUpdate`, `TerrainPopulated` | time and state |

y points up. The place of a block in `Blocks` is x × 2048 + z × 128 + y. In the lists of 4 bits, two blocks share a byte, and the first of the two has the low four bits.

**Chunk in Anvil.** `Level` holds a list `Sections`. A section is a cube of 16 × 16 × 16 blocks; its height is the value `Y`, 0 for the lowest. Sections with nothing but air can be missing. The place of a block in a section is y × 256 + z × 16 + x. `Blocks` has 4096 bytes, and `Data`, `SkyLight` and `BlockLight` have 2048 bytes each, with the low four bits first. Block numbers above 255 have four more bits in another list, `Add`. `Biomes` gives the kind of landscape for each column, as 256 bytes at z × 16 + x.

**Chunk with a palette.** Later versions replace `Blocks` and `Data`. A section then has a list `Palette` of the kinds of block in it, each with a `Name` such as `minecraft:air`, and `BlockStates`, a list of 8-byte numbers with a palette number for every block, in the same order as before. A palette number takes as many bits as the highest one needs, but at least 4. The lowest bits of an 8-byte number come first. Up to `DataVersion` 2526 or so a palette number can run on into the next 8-byte number. After that it never does, and the remaining high bits stay empty.

From about `DataVersion` 2840 on there is no group `Level`. Its contents stand directly in the tree, the list is called `sections`, and each section holds a group `block_states` with `palette` and `data`. `data` can be missing; Overviewer then fills the section with the first kind of the palette.

## Open questions and notes

- Mojang's announcement calls the list of extra bits `AddBlocks`; Overviewer reads it as `Add`, as given above.
- The Python library NBT writes the 4-bit values of McRegion with the high four bits first. Mojang's own source has the low bits first.
- The two readers draw the line for the new packing of palette numbers at 2527 and 2529. The versions between them were test versions.
- Overviewer does not read the newest form of `Biomes`, so it is not described here.
- The Minecraft Wiki has the most used description, but it does not admit programs like the one used for this page. It was not opened.

## Sources

- [region.py](https://github.com/twoolie/NBT/blob/69d707b4418edaaa39da4bf14066261600ed7dea/nbt/region.py)
- [chunk.py](https://github.com/twoolie/NBT/blob/69d707b4418edaaa39da4bf14066261600ed7dea/nbt/chunk.py)
- [nbt.py](https://github.com/twoolie/NBT/blob/69d707b4418edaaa39da4bf14066261600ed7dea/nbt/nbt.py)
- [Chunk.java](https://github.com/Querz/NBT/blob/9133f65fbf8bb5abb49372bb04c3f8305ed70d2c/src/main/java/net/querz/mca/Chunk.java)
- [Section.java](https://github.com/Querz/NBT/blob/9133f65fbf8bb5abb49372bb04c3f8305ed70d2c/src/main/java/net/querz/mca/Section.java)
- [MCAUtil.java](https://github.com/Querz/NBT/blob/9133f65fbf8bb5abb49372bb04c3f8305ed70d2c/src/main/java/net/querz/mca/MCAUtil.java)
- [Overviewer: world.py](https://github.com/overviewer/Minecraft-Overviewer/blob/59a892101c957bd2bedee80fcd03101cb10c2ae6/overviewer_core/world.py)
- [Overviewer: nbt.py](https://github.com/overviewer/Minecraft-Overviewer/blob/59a892101c957bd2bedee80fcd03101cb10c2ae6/overviewer_core/nbt.py)
- [Mojang Minecraft Reader/Writer, FME documentation](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/minecraft/minecraft.htm)
- [New Minecraft Map Format, "Anvil"](http://web.archive.org/web/2012id_/http://www.mojang.com/2012/02/new-minecraft-map-format-anvil/)
- [Mojang's converter with its Java source](http://web.archive.org/web/2012id_/http://assets.minecraft.net/12w07a/Minecraft.AnvilConverter.zip)
- [Named Binary Tag specification](http://web.archive.org/web/20110723210920id_/http://www.minecraft.net/docs/NBT.txt)
- [Minecraft Save File Format in Beta 1.3](http://web.archive.org/web/2011id_/http://www.mojang.com/2011/02/16/minecraft-save-file-format-in-beta-1-3/)
