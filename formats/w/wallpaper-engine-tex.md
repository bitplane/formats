---
id: wallpaper-engine-tex
name: "Wallpaper Engine texture"
also_known_as: ["TEXV0005"]
kinds: ["texture", "animation"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Kristjan Skutta", "Tim Eulitz"]
first_released: "2016"
date_basis: "sourced limit: the year of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date", "samples"]
---

# Wallpaper Engine texture

Pictures in the moving desktop backgrounds of Wallpaper Engine. A file holds one picture with its smaller copies, a whole JPEG or PNG file, an animation made from a GIF file, or a film.

## How to recognise it

`TEXV0005`, a 0 byte, `TEXI0001`, a 0 byte. `TEXB000` follows at offset 46.

## Versions and variants

The block with the pictures has its own version, `TEXB0001` to `TEXB0004`. So has the block with the frames of an animation, `TEXS0001` to `TEXS0003`. See below.

## What opens it

| Program | What it does |
|---|---|
| [RePKG](https://github.com/notscuffed/repkg/tree/8005eb271f4cb5b9e375bafa912029a0d67b5eb8) (C#) | turns textures into common picture files and takes apart the packages they come in |
| [linux-wallpaperengine](https://github.com/Almamu/linux-wallpaperengine/blob/a0ddce586e9ff12e9d31ca6b103f6036cc1b68fe/docs/textures/TEXTURE_FORMAT.md) | shows the backgrounds on Linux |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RePKG: source of the texture reader](https://github.com/notscuffed/repkg/tree/8005eb271f4cb5b9e375bafa912029a0d67b5eb8/RePKG.Application/Texture)
- [linux-wallpaperengine: Texture storage format](https://github.com/Almamu/linux-wallpaperengine/blob/a0ddce586e9ff12e9d31ca6b103f6036cc1b68fe/docs/textures/TEXTURE_FORMAT.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): a container for the same DXT blocks

## Technical specification

From RePKG, compared with linux-wallpaperengine. Numbers have four bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | `TEXV0005`, 0, `TEXI0001`, 0 |
| 18 | pixel format |
| 22 | flags: 1 no smoothing, 2 no repeat at the edges, 4 animation, 32 film |
| 26, 30 | width and height of the texture |
| 34, 38 | width and height of the picture in it |
| 42 | not known |
| 46 | `TEXB000` and the version, 0 |
| 55 | number of pictures |

| Format | Pixels |
|---|---|
| 0 | 32 bits: red, green, blue, alpha |
| 4 | DXT5 |
| 6 | DXT3 |
| 7 | DXT1 |
| 8 | 2 bytes: red, green |
| 9 | 1 byte: red |

**More fields before the pictures.** `TEXB0003` has one number more: the kind of picture file, or −1 for plain pixels. `TEXB0004` has that and another number, 1 for an MP4 film.

**Pictures.** Each begins with the number of its mipmaps. Then for each mipmap:

| Version | Fields before the data |
|---|---|
| 1 | width, height, length |
| 2, 3 | width, height, 1 if packed with LZ4, length after unpacking, length in the file |
| 4, film | the numbers 1 and 2, a text that ends with 0, the number 1, then as in version 2 |
| 4, no film | as in version 3 |

If the kind of picture file is not −1, the data is a whole file of that kind, such as PNG or JPEG. The numbers are those of the FreeImage library. In a film, the data is an MP4 file.

**Animation.** If the flag 4 is set, a block follows the pictures: `TEXS000` and the version, 0, the number of frames. Version 3 then has the width and height of the animation. Each frame has eight values of four bytes:

| Value | Meaning |
|---|---|
| 1 | which picture, a whole number |
| 2 | time, a floating point number |
| 3, 4 | x and y in the picture |
| 5, 6 | width, and a second part of it for turned frames |
| 7, 8 | a second part of the height, and height |

Values 3 to 8 are whole numbers in `TEXS0001` and floating point numbers later.

## Open questions and notes

- The two sources do not agree on flag 1. RePKG calls it "no interpolation", the other "interpolation".
- The other source describes format 0 as "ARGB8888". RePKG calls it "RGBA8888".
- A few commits of linux-wallpaperengine are marked as written with an AI program.

## Sources

- RePKG: [`TexHeaderReader.cs`](https://github.com/notscuffed/repkg/blob/8005eb271f4cb5b9e375bafa912029a0d67b5eb8/RePKG.Application/Texture/TexHeaderReader.cs), [`TexImageContainerReader.cs`](https://github.com/notscuffed/repkg/blob/8005eb271f4cb5b9e375bafa912029a0d67b5eb8/RePKG.Application/Texture/TexImageContainerReader.cs), [`TexImageReader.cs`](https://github.com/notscuffed/repkg/blob/8005eb271f4cb5b9e375bafa912029a0d67b5eb8/RePKG.Application/Texture/TexImageReader.cs), [`TexFrameInfoContainerReader.cs`](https://github.com/notscuffed/repkg/blob/8005eb271f4cb5b9e375bafa912029a0d67b5eb8/RePKG.Application/Texture/TexFrameInfoContainerReader.cs)
- [linux-wallpaperengine: Texture storage format](https://github.com/Almamu/linux-wallpaperengine/blob/a0ddce586e9ff12e9d31ca6b103f6036cc1b68fe/docs/textures/TEXTURE_FORMAT.md)
- Offset 46: [TrID's definition list](https://mark0.net/soft-trid-deflist.html) agrees
- Date limit: [Wikipedia, Wallpaper Engine](https://en.wikipedia.org/wiki/Wallpaper_Engine)
- [RePKG: source of the texture reader](https://github.com/notscuffed/repkg/tree/8005eb271f4cb5b9e375bafa912029a0d67b5eb8/RePKG.Application/Texture)
