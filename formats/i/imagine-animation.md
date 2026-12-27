---
id: imagine-animation
name: "Imagine 3D animation"
also_known_as: []
kinds: ["animation"]
extensions: ["0001", "0002", "0003"]
mime_types: []
platforms: ["Amiga", "DOS"]
developers: ["Impulse"]
first_released: "<=1993"
date_basis: "sourced limit: Imagine 2.0 for DOS"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Imagine 3D animation

Animations of Imagine, a 3D program by Impulse. It began on the Amiga, came from the older Turbo Silver, and draws its scenes by ray tracing. These are IFF files of a kind of their own, not the usual Amiga ANIM.

## How to recognise it

By TrID's list. All of them are IFF files, so they start with `FORM` and a 32-bit size.

| Kind | At offset 8 | Then |
|---|---|---|
| picture, `.0001`, `.0002` and so on | `IANDBPCT` | `CMAP` at 24, `BODY` at 80 |
| script | `IANMANNO` | `BMHD` at 60, `CAMG` at 88, `BODY` at 100 |

So the IFF type is `IAND` in the first and `IANM` in the second.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Imagine (Amiga and DOS, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/i-anim.trid.xml), from 32 files
- [TrID's definition of the script](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/i-anim-script.trid.xml), from 6 files
- [WinWorld](https://winworldpc.com/product/imagine): what the program is

## Samples

None recorded yet.

## Original software

- [Imagine 2.0 for DOS](https://winworldpc.com/product/imagine) (1993) at WinWorld
- [Imagine 2.0, 3.0 and 4.0 for DOS](https://archive.org/details/imagine-3D-for-DOS) at the Internet Archive
- [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive has disks of Imagine for the Amiga from 1.0 (1991) to 4.0 (1995)

They were not opened for this page.

## Related formats

- [TDDD (Turbo Silver and Imagine objects)](../t/turbo-silver-tddd.md): 3D objects of Turbo Silver and Imagine
- [Imagine texture](../i/imagine-texture.md): another file of the same program
- [IFF ANIM](../i/iff-anim.md): the usual animation format of the Amiga, with the type `ANIM`

## Technical specification

`BMHD`, `CMAP`, `CAMG` and `BODY` are the names of ordinary chunks of an [ILBM](../i/ilbm.md) picture: size, colours, screen mode and pixels. What the 4 bytes of `BPCT`, the first chunk of the picture kind, mean isn't known, and neither is the way that one picture follows from the one before.

The distances allow a guess. From `CMAP` at 24 to `BODY` at 80 is 56 bytes. Without the head of `CMAP` that is 48 bytes, which is room for 16 colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: [WinWorld](https://winworldpc.com/product/imagine), which dates version 2.0 to 1993
- [TrID's definition of the animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/i-anim.trid.xml)
- [TrID's definition of the script](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/i-anim-script.trid.xml)
