---
id: tim2
name: "TIM2"
also_known_as: ["CLUT2"]
kinds: ["texture"]
extensions: ["tm2", "tim2", "cl2"]
mime_types: []
platforms: ["PlayStation"]
developers: ["web technology"]
first_released: "<=1999"
date_basis: "sourced limit: the date of version 4 of the specification"
registry_ids:
  just_solve: "TIM2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tim2", "tim2TXC"]
opened_by: "library"
status: researched
needs: []
---

# TIM2

TIM2 is an image and texture format for the PlayStation 2. It was made by web technology Corp., a Japanese company, which let PlayStation 2 developers and makers of tools use it without paying.

See also [TIM](../t/tim-playstation-graphics.md).

## How to recognise it

A TIM2 file begins with ASCII "`TIM2`". Its sister format for palettes, CLUT2, begins with "`CLT2`".

Names other tools give it: `TIM2 PlayStation2 bitmap`, `TIM PS2 :tim2:`, `image:DigitalWorks.Tim2Format`, `TIM PS2 :txc:`, `WWE SmackDown vs. Raw (SVR) series Textures Container`.

## Versions and variants

The header holds a version number, which is usually 4, the version that the specification describes. Numbers from 128 to 191 are for private versions that the official tools can't load, and 192 to 255 for private versions that they can.

CLUT2 files (`.cl2`) have the same structure with a palette and no picture.

`.txc` files hold TIM2 textures from the WWE SmackDown vs. Raw games.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| [ps2-tim2-tool](https://github.com/PS2HomeDeveloper/ps2-tim2-tool/tree/eb6261e478d6bcf441dbf2d2b74e7e150df44d62) (C and Python) | converts pictures to TIM2 and back, with 4, 8, 16, 24 or 32 bits, both storage modes of the palette and smaller copies for direct colours |
| wuimg | decodes the picture |
| gameextractor | separate converter |
| GARbro | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Rainbow](https://github.com/marco-calautti/Rainbow/)
- [Tim2bmp Converter Tool](https://www.romhacking.net/utilities/661/)

## Documentation

- [TIM2 file format specification, version 4](https://github.com/GirianSeed/tim2/blob/47ee95bfe12131df21dfb9830eec0a4a436a7350/webtech/tim2v4b_e/tim2.txt), web technology Corp., 2 December 1999, in English
- [CLUT2 format specification, version 4](https://github.com/GirianSeed/tim2/blob/47ee95bfe12131df21dfb9830eec0a4a436a7350/webtech/tim2v4b_e/clut2.txt), 18 November 1999
- [The maker's sample programs in C](https://github.com/GirianSeed/tim2/tree/47ee95bfe12131df21dfb9830eec0a4a436a7350/webtech/tim2sample_e), among them one that checks files
- [Sony's changed version of that code](https://github.com/GirianSeed/tim2/tree/47ee95bfe12131df21dfb9830eec0a4a436a7350/sample), from its development kit
- [PlayStation 2 GS User's Manual](https://github.com/DarrenRainey/PS2-Programming-Docs/blob/b13fb347ceebd3f71a0ce978adb15b60c64ed6ec/GS_Users_Manual.pdf), which the specification refers to for the graphics chip's registers
- The [source of wuimg](https://codeberg.org/kaleido/wuimg) also describes the layout

## Samples

- [dexvert samples: tim2](https://sembiance.com/fileFormatSamples/image/tim2/)
- [dexvert samples: tim2TXC](https://sembiance.com/fileFormatSamples/image/tim2TXC/)
- [The maker's 11 test pictures](https://github.com/GirianSeed/tim2/tree/47ee95bfe12131df21dfb9830eec0a4a436a7350/webtech/tim2img_e): one for each kind of pixel and palette, one with 128-byte alignment and one with the second palette order

## Original software

web technology also made a Photoshop plug-in, `tim2plugin100.zip` (`wt_tim2.8bi`). The [archive of its files](https://github.com/GirianSeed/tim2) lists it as missing.

## Related formats

- [TIM](../t/tim-playstation-graphics.md): the older PlayStation format

## Technical specification

From the maker's specification. Low byte first. The file header, 16 bytes:

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | `TIM2` |
| 4 | 1 | version |
| 5 | 1 | alignment: 0 for 16 bytes, 1 for 128 bytes |
| 6 | 2 | number of pictures |
| 8 | 8 | zeros |

Each picture starts at a multiple of the alignment, and so do its pixels and its palette. With an alignment of 128, 112 bytes of padding follow the file header. The picture header, 48 bytes:

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | size of the whole picture: header, pixels and palette |
| 4 | 4 | size of the palette |
| 8 | 4 | size of the pixels, with all the smaller copies |
| 12 | 2 | size of the header, with everything before the pixels |
| 14 | 2 | number of colours in the palette |
| 16 | 1 | picture format, always 0 |
| 17 | 1 | number of sizes (mipmaps): 1 to 7, or 0 for a palette without a picture |
| 18 | 1 | kind of palette |
| 19 | 1 | kind of pixel |
| 20 | 2 | width |
| 22 | 2 | height |
| 24 | 8 | value for the TEX0 register of the graphics chip |
| 32 | 8 | value for the TEX1 register |
| 40 | 4 | values for the TEXA, FBA and PABE registers |
| 44 | 4 | value for the TEXCLUT register |

**Mipmap header.** Only there when the picture has two or more sizes: two register values of 8 bytes each, then 4 bytes for the size of each copy, padded to a multiple of 16.

**User space.** What is left of the header is free for the program. It may begin with an extended header of 16 bytes: `eXt` and a zero byte, the size of the used space with this header, the size of the user's data, and 4 zero bytes. A comment in ASCII that ends with a zero byte can follow the user's data.

**Pixels.** The kind is 1 for 16 bits, 2 for 24 bits, 3 for 32 bits, 4 for 4 bits with a palette and 5 for 8 bits with a palette. Colours are red, green, blue, alpha from the lowest bits up. In 16 bits, the colours have 5 bits each and alpha has 1. In 32 bits, an alpha of 128 is fully opaque. In 4 bits, the low half of a byte is the first pixel. Each smaller copy starts at a multiple of 16 bytes.

**Palette.** The low 6 bits of the kind are 0 for none, or 1, 2 or 3 for 16, 24 or 32 bits a colour. Bit 7 is the storage mode (0 for CSM1, 1 for CSM2), and bit 6 marks mixed order for pictures of 16 colours. The palette can hold several sets of 16 or 256 colours.

**Mixed order.** Used in CSM1 for all palettes of 256 colours, and for those of 16 colours if bit 6 is set. In each group of 32 colours, colours 8 to 15 change places with 16 to 23.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIM2), CC0
- [dexvert: `src/format/image/tim2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tim2.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 418
- <https://openkh.dev/common/tm2.html>
- [wuimg: `src/lib/tim2.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/tim2.c)
- Date, layout and maker: [TIM2 specification, version 4](https://github.com/GirianSeed/tim2/blob/47ee95bfe12131df21dfb9830eec0a4a436a7350/webtech/tim2v4b_e/tim2.txt), read 2026-12-23
- [GirianSeed's archive of web technology's files](https://github.com/GirianSeed/tim2)
- [CLUT2 format specification, version 4](https://github.com/GirianSeed/tim2/blob/47ee95bfe12131df21dfb9830eec0a4a436a7350/webtech/tim2v4b_e/clut2.txt)
- [The maker's sample programs in C](https://github.com/GirianSeed/tim2/tree/47ee95bfe12131df21dfb9830eec0a4a436a7350/webtech/tim2sample_e)
- [Sony's changed version of that code](https://github.com/GirianSeed/tim2/tree/47ee95bfe12131df21dfb9830eec0a4a436a7350/sample)
- [PlayStation 2 GS User's Manual](https://github.com/DarrenRainey/PS2-Programming-Docs/blob/b13fb347ceebd3f71a0ce978adb15b60c64ed6ec/GS_Users_Manual.pdf)
