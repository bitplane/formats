---
id: ham-e
name: "HAM-E (Black Belt)"
also_known_as: []
kinds: ["raster"]
extensions: ["iff"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt"]
first_released: "~1990"
date_basis: "unsourced estimate"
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

# HAM-E (Black Belt)

Pictures for HAM-E, a device by Black Belt that gave older Amiga computers many more colours. The picture is an ordinary Amiga file, with hidden orders for the device in its first lines.

## How to recognise it

An IFF picture whose first line has the bytes `A2 F5 84 DC 6D B0 7F`, followed by `14` or `18` (RECOIL). The bytes are spread over the bitplanes, so they cannot be seen in the file.

## Versions and variants

| Mode | Byte | Source |
|---|---|---|
| REG: 256 colours | `14` | RECOIL |
| HAME: colours made from the pixel before | `18` | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify), section about HAM-E

## Samples

None recorded yet.

## Original software

- The HAM-E support software by Black Belt Systems, on three disks, with the paint program REG-Paint V2.R23 of 1991 on disk 2. Copies are on the [ANews 1 CD](https://discmaster.textfiles.com/browse/4907/AnewsCD01.iso/SiteWeb/Install/install/video_card), as `hame_d1.dms` to `hame_d3.dms`. In that copy of disk 2 one bit is damaged, so it has to be mended before it unpacks

## Related formats

- [DCTV (Digital Creations)](../d/dctv-digital-creations.md): a device with a similar idea
- [UPB8](../u/upb8.md) and [PLT8](../p/plt8-palette.md): brushes and palettes of the paint program REG-Paint

## Technical specification

Two pixels of 4 bits together make one byte for the device. Lines that begin with the special bytes set 64 colours each. In the HAME mode the top 2 bits of a byte say whether it is a colour from the list or a change to one part of the colour before it (RECOIL).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify)
- [RECOIL: `recoil.fu` line 15720](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15720)
