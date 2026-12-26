---
id: vistapro-animation
name: "VistaPro animation"
also_known_as: ["VAN", "VANIM"]
kinds: ["animation", "raster"]
extensions: ["van"]
mime_types: []
platforms: ["DOS"]
developers: ["Virtual Reality Laboratories"]
first_released: "<=1993"
date_basis: "sourced limit: a file on the VistaPro 3.0 disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# VistaPro animation

Flights over a landscape, made with VistaPro, a program that draws scenery from real height data. The file is about as simple as an animation can be: a head, a palette, and unpacked pictures. The layout was worked out for this page.

## How to recognise it

The file starts with `VANIMPC` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| VistaPro 3 (DOS, closed) | the program itself; its `VIEWER.EXE` stands beside the sample |

The sample was read for this page with the layout below.

## Documentation

No description was found. The layout below comes from a sample.

- [Help of VistaPro 4.2](https://archive.org/details/vista-pro-4.2): its list of file types has `.flc` and `.avi`, but no `.van`. So the later Windows version seems to have dropped the format
- [WinWorld](https://winworldpc.com/product/vistapro): what the program is

## Samples

- [VistaPro 3.20](https://archive.org/details/vistapro320): `DEMOS/VP3/VPDEMO.VAN`, 193 pictures of 80 x 50 dots
- [Disc of VistaPro 3.0](https://archive.org/details/pcguide_vistapro) has the same file

## Original software

- [VistaPro 3.20](https://archive.org/details/vistapro320) (1995) at the Internet Archive, and [the disc of VistaPro 3.0](https://archive.org/details/pcguide_vistapro)
- [VistaPro 1.01](https://winworldpc.com/product/vistapro) (1992) at WinWorld

The programs were not run for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the animation that the later version writes
- [VGAPaint 386 animation](../v/vgapaint-386-animation.md): another animation with the ending `.van`

## Technical specification

Worked out from one file, `VPDEMO.VAN` (773,024 bytes). It fits to the last byte, and the pictures look right. All numbers are 32 bits long with the low byte first.

| Offset | In the sample | What it is |
|---|---|---|
| 0 | `VANIMPC`, zero | mark |
| 8 | 4,000 | bytes in a picture |
| 12 | 1,024 | offset of the first picture |
| 16 | 4,000 | bytes in a picture, again |
| 20 | 256 | offset of the palette |
| 24 | 80 | width |
| 28 | 50 | height |
| 32 | 1 | not known |
| 36 | 19 | not known |
| 40 | 0 | zeros up to 255 |
| 256 | | palette: 256 colours of 3 bytes, red, green, blue. The largest value in the sample is 48; times 4 it gives a natural picture, so the scale is most likely that of VGA, 0 to 63 |
| 1024 | | pictures, one after another, 1 byte in a pixel, top row first |

No field in the head gives the number of pictures. It follows from the size of the file: (773,024 - 1,024) / 4,000 = 193.

## Open questions and notes

- The numbers at 32 and 36, and which of the two at 8 and 16 is which. A sample of another size would help
- How fast the pictures follow one another

## Sources

- Date: `VPDEMO.VAN` on the [disc of VistaPro 3.0](https://archive.org/details/pcguide_vistapro) is dated 17 June 1993
- The layout: the same file in [VistaPro 3.20](https://archive.org/details/vistapro320)
- [Help of VistaPro 4.2](https://archive.org/details/vista-pro-4.2)
- [WinWorld](https://winworldpc.com/product/vistapro)
