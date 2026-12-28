---
id: adobe-texture-format
name: "Adobe Texture Format"
also_known_as: ["ATF"]
kinds: ["texture"]
extensions: ["atf"]
mime_types: []
platforms: ["Flash", "Adobe AIR"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Adobe Texture Format

Textures for games made with Flash and AIR. One file can hold the same picture for several kinds of graphics chip, each compressed in the way that chip can use directly. The chip unpacks it by itself while drawing.

## How to recognise it

`ATF`. The byte at offset 6 is `FF` in the newer versions.

## Versions and variants

| Version | What is different |
|---|---|
| 0 | no version number. Lengths have three bytes |
| 1 and later | the byte `FF` at offset 6 and a version number. Lengths have four bytes |
| 2 | the byte at offset 5 tells how many mipmaps are really there |
| 3 | also has data in ETC2 |

## What opens it

| Program | What it does |
|---|---|
| [Starling's manual](https://books.openfl.org/starling-manual/advanced-topics/atf-textures.html) | describes Adobe's tools: `png2atf` makes the files, `ATFViewer` shows them, `atfinfo` lists what is in them |
| [OpenFL](https://github.com/openfl/openfl/blob/f66705ce44a285a0fbfba3cc885a443ab6f82c33/src/openfl/display3D/_internal/ATFReader.hx) (Haxe) | reads formats 3 and 5 |
| [atf2png](https://github.com/Gl0/atf2png/blob/597585030ad40a7890d8dd7452d1ee6993c2f4c1/ATF/Atf.cs) (C#) | turns the DXT part of formats 3 and 5 into a PNG file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Adobe: ATF file format](https://www.adobe.com/devnet/archive/flashruntimes/articles/atf-file-format.html) (not checked: the site refuses automated readers)
- [Starling manual: ATF textures](https://books.openfl.org/starling-manual/advanced-topics/atf-textures.html)
- [OpenFL: `ATFReader.hx`](https://github.com/openfl/openfl/blob/f66705ce44a285a0fbfba3cc885a443ab6f82c33/src/openfl/display3D/_internal/ATFReader.hx), source of a reader
- [Starling: `AtfData.as`](https://github.com/Gamua/Starling-Framework/blob/80a9021dcf47c6494be977c2b6d51b9448dc024a/starling/src/starling/textures/AtfData.as), source of a reader for the header

## Samples

None recorded yet.

## Original software

- [Adobe AIR SDK 32.0](https://archive.org/details/airsdk-32): March 2019; its folder `atftools` has `png2atf.exe`, `dds2atf.exe`, `pvr2atf.exe`, `atfinfo.exe` and `ATFViewer.exe`
- [png2atf 1.0.1](https://archive.org/details/png2atf): 2013, by pol2095; a program by somebody else that writes the format

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): a container for DXT textures
- [PVR Texture (Sega Dreamcast)](../p/pvr-texture.md): a container for PVRTC textures
- [KTX](../k/ktx.md): a later container for all these kinds
- [JPEG XR](../j/jpeg-xr.md): used inside the formats 0, 1, 2 and 4

## Technical specification

From the three sources above. In numbers of several bytes the high byte comes first.

**Start, version 0**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `ATF` |
| 3 | 3 | number of bytes that follow this field |
| 6 | 4 | picture header, see below |

**Start, version 1 and later**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `ATF` |
| 5 | 1 | from version 2: lowest bit 1 if only the largest mipmap is filled, other seven bits the number of mipmaps in the file |
| 6 | 1 | `FF` |
| 7 | 1 | version |
| 8 | 4 | number of bytes that follow this field |
| 12 | 4 | picture header |

**Picture header**

| Size | Meaning |
|---|---|
| 1 | highest bit: 1 for a cube map. Other bits: format |
| 1 | width, as a power of two: 9 means 512 |
| 1 | height, in the same way |
| 1 | number of mipmaps |

| Format | Content |
|---|---|
| 0 | RGB, as JPEG XR |
| 1 | RGB and alpha, as JPEG XR |
| 2 | blocks for each kind of chip, packed again with JPEG XR and LZMA |
| 3 | blocks for each kind of chip, as they are |
| 4, 5 | the same as 2 and 3, with alpha |
| 12, 13 | the same as 2 and 4, with loss |

**Data of formats 3 and 5.** For each side of the cube (one, or six), for each mipmap from the largest down, for each kind of chip: a length and that many bytes. The length has three bytes in version 0 and four later. A length of 0 means that this kind is missing. The kinds come in this order: DXT1 (DXT5 with alpha), PVRTC, ETC1 and, from version 3, ETC2.

## Open questions and notes

- How the packed formats 0, 1, 2, 4, 12 and 13 are divided is not in these sources.
- atf2png also accepts a file that is packed with gzip as a whole.

## Sources

- Date: no source
- [OpenFL: `ATFReader.hx`](https://github.com/openfl/openfl/blob/f66705ce44a285a0fbfba3cc885a443ab6f82c33/src/openfl/display3D/_internal/ATFReader.hx), [`ATFFormat.hx`](https://github.com/openfl/openfl/blob/f66705ce44a285a0fbfba3cc885a443ab6f82c33/src/openfl/display3D/_internal/ATFFormat.hx) and [`ATFGPUFormat.hx`](https://github.com/openfl/openfl/blob/f66705ce44a285a0fbfba3cc885a443ab6f82c33/src/openfl/display3D/_internal/ATFGPUFormat.hx)
- [Starling: `AtfData.as`](https://github.com/Gamua/Starling-Framework/blob/80a9021dcf47c6494be977c2b6d51b9448dc024a/starling/src/starling/textures/AtfData.as): the byte at offset 5, formats 12 and 13
- [atf2png: `Atf.cs`](https://github.com/Gl0/atf2png/blob/597585030ad40a7890d8dd7452d1ee6993c2f4c1/ATF/Atf.cs): what the lengths count, pixels of the formats
- [Starling manual: ATF textures](https://books.openfl.org/starling-manual/advanced-topics/atf-textures.html): purpose and tools
- [Adobe: ATF file format](https://www.adobe.com/devnet/archive/flashruntimes/articles/atf-file-format.html)
