---
id: neon-grafix
name: "NeoN Grafix"
also_known_as: ["NeoN", "NeoN Grafix 3D", "Neon Animation Studio", "RIP"]
kinds: ["3D model or scene", "texture"]
extensions: ["bdy", "scn", "map", "mat", "bda", "shp"]
mime_types: []
platforms: ["Atari Falcon"]
developers: ["Ole Dittmann", "Jens Stutte"]
first_released: "<=1994"
date_basis: "sourced limit: the demo for the Atari Falcon"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# NeoN Grafix

Objects, scenes, materials and textures of NeoN Grafix 3D, a German program for drawing and animating in three dimensions. It comes from the Atari Falcon. A later demo is on a disc with software for OS/2.

## How to recognise it

Each kind starts with its own text:

| Text at the start | Ending | What it is |
|---|---|---|
| `RIP OBJ.:` and a zero byte | `.bdy` | object |
| `RIP SCN.:` and a zero byte | `.scn` | scene |
| `Rip-Mapfile:` and four zero bytes | `.map` | texture |
| `NeoN Materials ` | `.mat` | materials |
| `RIP-3D-Object(ascii)` | `.bda` | object as text |
| `RIP-2D-Shape(ascii)` | `.shp` | flat outline or letter as text |

The last three come from TrID's definitions, the first three also from files opened for this page.

## Versions and variants

The number after the mark, probably the version, is 4 in the objects and 17 in the scene that were opened. The byte after it tells the order of bytes: 1 for the high byte first, as on the Atari, and 0 for the low byte first.

## What opens it

| Program | What it does |
|---|---|
| NeoN Grafix 3D (Atari Falcon, closed) | the program itself: object editor, scene editor, animation and rendering |

The objects and textures were read for this page with the layouts below.

## Documentation

No description was found. The layouts below come from the files themselves.

- [Text of the demo](http://cd.textfiles.com/crawlycrypt2/falcon/crm_demo/neondemo/readme.txt), in German: the parts of the program and its keys
- TrID's definitions of the [object](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bdy-neon.trid.xml), from 114 files, the [scene](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/scn-neon.trid.xml), from 47, the [texture](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/map-neon.trid.xml), from 68, the [materials](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mat-neon.trid.xml), from 4, the [object as text](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bda-neon.trid.xml), from 2, and the [outline as text](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/shp-neon.trid.xml), from 23

## Samples

- [Folder of the demo](http://cd.textfiles.com/crawlycrypt2/falcon/crm_demo/neondemo/): `torus.bdy`, `hammer.bdy`, `empty.bdy`, `hammer.scn`, `rand16.map` and pictures the program made (`anim0000.bin` to `anim0011.bin`)

## Original software

- [Demo for the Atari Falcon](http://cd.textfiles.com/crawlycrypt2/falcon/crm_demo/neondemo/) (1994), on the disc Crawly Crypt Collection, volume 2. The same disc is at the [Internet Archive](https://archive.org/details/crawlyvol2)
- `neondemo.zip` (January 1997), "NeoN Grafix 3D - DEMO", on a [disc with software for OS/2](http://cd.textfiles.com/hobbesos29709/disk1/00GLOBAL.TXT)

None of these programs was run for this page.

## Related formats

None known. The mark `RIP` has nothing to do with RIPscrip.

## Technical specification

**Object, `.bdy`.** Tested on `torus.bdy`, `hammer.bdy` and `empty.bdy`: the parts fill all three to the last byte, and the first two were drawn from their points and faces.

| Offset | Bytes | What it is |
|---|---|---|
| 0 | 10 | `RIP OBJ.:` and a zero byte |
| 10 | 1 | 4, probably the version |
| 11 | 1 | 1 for the high byte first, 0 for the low byte first |
| 12 | 2 | 1 |
| 14 | 2 | number of points |
| 16 | 2 | number of faces |
| 18 | 2 | number of materials |
| 20 | 14 each | points: 2 bytes not known, then x, y and z as 4-byte floats |
| after them | 28 each | faces |
| after them | 256 each | materials |

A face:

| Offset | Bytes | What it is |
|---|---|---|
| 0 | 1 | number of corners, 3 to 8 seen |
| 1 | 3 | not known: 1, then 0 or 1, then 0 |
| 4 | 8 | four 16-bit numbers, not known. The first is 0 to 5, the second 0 or 1, the others 0 |
| 12 | 16 | places of the corners in the list of points, counted from 0. There is room for eight; those not used hold numbers without a meaning that is known |

A material starts with its name, such as `Blue_Plastik`, `Iron-Head` or `Wooden-Shaft`. Floats follow, probably colours and strength of the light, and from 128 on the names of two textures and a TGA picture, `noname.map` and `noname.tga` where none is set.

**Texture, `.map`.** From `rand16.map` alone: after the 16 bytes of the text come 01 00 and three times 10 00 (hexadecimal), then 4,096 bytes. That fits a cube of 16 x 16 x 16 values with one byte each.

**Scene, `.scn`.** `hammer.scn` has 11 01 (hexadecimal) after its text, so probably version 17 with the high byte first. It names the object file `hammer.bdy`, and entries called `sphere`, `camera` and `light` that use `empty.bdy`. Floats beside the names are probably places and turns.

**Pictures the program made, `.bin`.** `anim0000.bin` holds 320 x 240 dots without a head, 16 bits each with the high byte first: 5 bits red, 6 green, 5 blue.

## Open questions and notes

- The scene, the materials, and the numbers in points and faces that aren't known
- Whether the later demo writes the same files

## Sources

- Date: the [text of the demo](http://cd.textfiles.com/crawlycrypt2/falcon/crm_demo/neondemo/readme.txt), dated 24 November 1994
- [List of the Crawly Crypt Collection, volume 2](http://cd.textfiles.com/crawlycrypt2/master.lst), which describes the demo for the Falcon
- [List of a disc with software for OS/2](http://cd.textfiles.com/hobbesos29709/disk1/00GLOBAL.TXT), which names the later demo
- [object](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bdy-neon.trid.xml)
- [scene](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/scn-neon.trid.xml)
- [texture](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/map-neon.trid.xml)
- [materials](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mat-neon.trid.xml)
- [object as text](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bda-neon.trid.xml)
- [outline as text](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/shp-neon.trid.xml)
