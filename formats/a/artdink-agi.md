---
id: artdink-agi
name: "Artdink AGI"
also_known_as: []
kinds: ["raster"]
extensions: ["agi"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Artdink"]
first_released: "<=2008"
date_basis: "sourced limit: the files on the [disc of Arcana Heart](https://archive.org/details/arcana-heart-ntsc-ps-2-iso), March 2008"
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

# Artdink AGI

A file with one or more pictures and their palettes, from PlayStation 2 games by Artdink. The PlayStation 2 versions of Arcana Heart, Suggoi! Arcana Heart 2 and Utau * Tumbling Dice use the same layout. The pixels are in the forms that the console's graphics chip uses.

## How to recognise it

No signature. The number of pictures is at offset 4 and the first entry of the list at 8. The ending is the only clear sign.

## Versions and variants

In the games of the Arcana Heart series a file can also be packed as a whole. It then has the ending `.cmp` and begins with the text `COMPRESSED`. Several files can lie in a container with the ending `.arx`.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the first picture |
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ecole.gd) (GDScript) | unpacks `.arx` and `.cmp` files and converts the first picture to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAGI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageAGI.cs)
- [Verviewer, `Artdink AGI.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20AGI.cs): reads it the same way. Its README says that GPT-5 wrote it in imitation of GARbro.
- [PS2 Visual Novel Tool, `ecole.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ecole.gd): the variant of the Arcana Heart games

## Samples

None recorded yet.

## Original software

- [Arcana Heart](https://archive.org/details/arcana-heart-ntsc-ps-2-iso), for the PlayStation 2, files of March 2008

It was not opened for this page.

## Related formats

- [Artdink TEX](artdink-tex.md), [TAG](artdink-tag.md), [FAC](artdink-fac.md) and [TXF](artdink-txf.md): other pictures by the same maker
- [Artdink 2DC](artdink-2dc.md): pictures of people put together from parts
- [TIM2](../t/tim2.md): Sony's own picture format for the console

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 2 | number of pictures |
| 6 | 2 | number of palettes |
| 8 | 20 each | entries for the pictures, then entries for the palettes |

An entry:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the data in the file |
| 4 | 4 | bits 16 to 18 give the kind of pixel |
| 8 | 8 | not known |
| 16 | 2 | width |
| 18 | 2 | height |

| Kind | Pixels |
|---|---|
| 1 | 24 bits: red, green, blue |
| 2 | 16 bits: 5 bits each, red lowest |
| 3 | 8 bits with a palette of 256 colours |
| 4 | 4 bits with a palette of 16 colours, left pixel in the low half; a row takes (width + 1) / 2 bytes |

Rows go from top to bottom.

**Palette:** 4 bytes a colour: red, green, blue, transparency from 0 to 128, where 128 is solid. In palettes of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places.

**`.cmp`.** The text `COMPRESSED`, the unpacked size (4 bytes), then steps of 5 bytes: a count and 4 bytes that are repeated that many times.

**`.arx`.** The number of files is at 0x20 and the start of the data at 0x24. The entries start at 0x28 and take 40 bytes: name (32 bytes), size, start counted from the start of the data. In the first entry the start is at 0x1C instead, inside the field of the name.

## Open questions and notes

- The reader for the Arcana Heart games doesn't look at the kind of pixel. If the pixels don't start at 48, it takes them as 32 bits without a palette. That kind isn't in the list above.
- The readers show only the first picture and pair it with the first palette. How further pictures find their palettes isn't said.

## Sources

- Date: the files on the [disc of Arcana Heart](https://archive.org/details/arcana-heart-ntsc-ps-2-iso), March 2008
- [PS2 Visual Novel Tool, `ecole.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/ecole.gd)
- [GARbro, `ImageAGI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artdink/ImageAGI.cs)
- [Verviewer, `Artdink AGI.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/Artdink%20AGI.cs)
