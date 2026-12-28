---
id: 3ds-max-rpf
name: "3ds Max Rich Pixel Format (RPF)"
also_known_as: ["Rich Pixel File Format"]
kinds: ["raster"]
extensions: ["rpf"]
mime_types: []
platforms: ["Windows"]
developers: ["Discreet", "Autodesk"]
first_released: "<=2002"
date_basis: "sourced limit: an artist's text about RLA and RPF"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification", "date", "MIME type", "software that opens it"]
---

# 3ds Max Rich Pixel Format (RPF)

Pictures from the 3D program 3ds Max with much more than colour. A pixel can also hold its depth, its material, its object and the direction of the surface, and it can have several layers. Compositing programs use this to add fog, blur or light later. It replaced [RLA](../r/rla.md) in 3ds Max and grew out of it.

## How to recognise it

The extension is `.rpf`. No source gives the first bytes. The game archives of Rockstar Games have the same extension.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 3ds Max | reads and writes it, by Autodesk's help |

## Documentation

- [RPF Image File](https://help.autodesk.com/cloudhelp/2022/ENU/3DSMax-Manage-Scenes/files/GUID-4647FCAE-3781-43C0-99B3-01D9A531E6A8.htm), help of 3ds Max 2022: all channels
- [RPF files and the G-buffer](https://download.autodesk.com/global/docs/3dsmaxsdk2012/en_us/files/GUID-2A9A23AC-8863-42D2-A9AE-85F98C70FCF-315.htm), programmer's guide of 3ds Max 2012. It says that the source of the reader and writer is in the SDK, as `samples\images\rla\rla.cpp`
- [Background info on RLA and RPF files](https://forum.highend3d.com/t/background-info-rla-and-rpf-files-read-me/8262), 2002
- [RPF and the G-buffer](https://documentation.help/3DS-Max/idx_AT_rpfandthegbuffer.htm), in a copy of an older SDK help

## Samples

None recorded yet.

## Original software

- [3ds Max 2013](https://archive.org/details/autodesk-3ds-max-2013-x64), Autodesk

## Related formats

- [RLA](../r/rla.md): the older format, from Wavefront

## Technical specification

Not published as a text. The SDK of 3ds Max has the source of the reader and writer.

From the help of 3ds Max: the colours have 8 or 16 bits or 32-bit floating point for each channel. Alpha is optional. The other channels are optional too:

| Channel | Meaning |
|---|---|
| Z | distance from the camera |
| Material ID | number of the effects channel of the material |
| Object ID | number that the user gave to the object |
| UV | place on the texture |
| Normal | direction of the surface |
| Non-Clamped Color | colours brighter than white |
| Coverage | how much of the pixel the surface fills |
| Node Render ID | a colour for each object |
| Color | colour from the material, without transparency |
| Transparency | how clear the surface is |
| Velocity | movement on the screen |
| Sub-Pixel Weight | part of the pixel's colour that comes from this layer |
| Sub-Pixel Mask | 16 bits, 4 by 4, for smooth edges |

## Open questions and notes

None recorded yet.

## Sources

- [RPF Image File](https://help.autodesk.com/cloudhelp/2022/ENU/3DSMax-Manage-Scenes/files/GUID-4647FCAE-3781-43C0-99B3-01D9A531E6A8.htm)
- [RPF files and the G-buffer](https://download.autodesk.com/global/docs/3dsmaxsdk2012/en_us/files/GUID-2A9A23AC-8863-42D2-A9AE-85F98C70FCF-315.htm)
- [Background info on RLA and RPF files](https://forum.highend3d.com/t/background-info-rla-and-rpf-files-read-me/8262)
