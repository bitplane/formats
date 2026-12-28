---
id: emergency-4-model
name: "Emergency 4 model (V3O, VMO)"
also_known_as: []
kinds: ["3D model or scene", "animation"]
extensions: ["v3o", "vmo"]
mime_types: []
platforms: ["Windows"]
developers: ["Sixteen Tons Entertainment"]
first_released: "<=2006"
date_basis: "sourced limit: [Wikipedia](https://en.wikipedia.org/wiki/Emergency_4) gives 13 April 2006 for the game, whose own files the open add-on reads"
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

# Emergency 4 model (V3O, VMO)

The models of the rescue game Emergency 4. The `.v3o` file is the body, the `.vmo` file its skeleton and the movements of the bones.

## How to recognise it

A plain `.v3o` is text and starts with `[VNUM=`, for example `[VNUM=1.43]`. The `.v3o` files of the game itself are packed and start with the bytes `D3 C0 37 13`. A `.vmo` starts with `VMOTC` or `VMOTA`.

## Versions and variants

- plain text, written by exporters and used in mods
- packed: all models of the game itself, and some `.vmo` files
- `VMOTC` keeps the bounding boxes as 32-bit numbers, `VMOTA` as 16-bit numbers

## What opens it

| Program | What it does |
|---|---|
| [EM4 v3o importer/exporter](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/tree/cac291ba0a5672fb0bc3c00e4736558b2c377e61) 1.5 for Blender 4.2 and later (open, GPL 2 or later) | reads and writes both files |

## Documentation

- [README](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/blob/cac291ba0a5672fb0bc3c00e4736558b2c377e61/README.md) of the add-on
- [v3ofile.py](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/blob/cac291ba0a5672fb0bc3c00e4736558b2c377e61/v3ofile.py): the lines of the text file
- [vmofile.py](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/blob/cac291ba0a5672fb0bc3c00e4736558b2c377e61/vmofile.py): the `.vmo` file and the packing

## Samples

- two `.vmo` files, `adult_anim.vmo` and `bindpose.vmo`, come with the [add-on](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/tree/cac291ba0a5672fb0bc3c00e4736558b2c377e61)

## Original software

- [Emergency 4, German demo](https://www.emergency-planet.com/files/file/282-emergency-4-german/) of Sixteen Tons Entertainment, on a site of players
- [Emergency 4 Deluxe](https://store.steampowered.com/app/757210/EMERGENCY_4_Deluxe/), sold on Steam

## Related formats

- [Virtools composition (NMO, CMO, VMO)](../v/virtools-nmo.md): another `.vmo`

## Technical specification

Packed file, little-endian: the 32-bit numbers `0x1337C0D3`, 1, the unpacked size, 0 and `0xECC83F2C`, then zlib data.

Lines of a `.v3o`:

| Line | Meaning |
|---|---|
| `SRF` | surface: name, texture, lighting, transparency |
| `D` | point: place, normal times 256, place on the texture times 1024 |
| `P` | polygon; points are counted from 1 |
| `K` | bone: name, parent, next sibling, first child |
| `BP` | a point in the space of one more bone |
| `BOX`, `N`, `CBOX` | bounds |
| `M`, `A` | a key frame and the points moved in it |

A `.vmo` goes on after the first five characters with the version (1 byte, 1), the number of animations (16 bits), the number of all frames and the number of bones (32 bits each). The first animation is mostly called `BindPose`; in some animals it is `BoneReference` or a real movement.

## Open questions and notes

- The list from which this name came also gives Emergency 3. Nothing opened proves that game's files.

## Sources

- [README](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/blob/cac291ba0a5672fb0bc3c00e4736558b2c377e61/README.md)
- [v3ofile.py](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/blob/cac291ba0a5672fb0bc3c00e4736558b2c377e61/v3ofile.py)
- [vmofile.py](https://github.com/losangelesi/V3o-VMO-Import-Export-Tool/blob/cac291ba0a5672fb0bc3c00e4736558b2c377e61/vmofile.py)
