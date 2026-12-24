---
id: ubisoft-xbt-texture
name: "Ubisoft XBT texture"
also_known_as: ["Dunia texture", "Watch Dogs texture"]
kinds: ["texture"]
extensions: ["xbt"]
mime_types: []
platforms: ["Windows", "Xbox", "Xbox 360"]
developers: ["Ubisoft"]
first_released: "<=2007"
date_basis: "sourced limit: a forum thread from September 2007 describes files of an Xbox game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "mime type"]
---

# Ubisoft XBT texture

Textures of Ubisoft's *Far Cry 2* and later Far Cry games, and of *Watch Dogs*. On Windows a file is an ordinary [DDS](../d/directdraw-surface.md) picture with a short header before it. An older Xbox game used the same ending for a different layout.

## How to recognise it

The files begin with `TBX` and a zero byte. Somewhere in the first few hundred bytes a second signature follows, `DDS` and a space.

The old Xbox files have no such signature. Their first number is said to be `00010403` in hexadecimal.

## Versions and variants

| Files | Version number | Header |
|---|---|---|
| Xbox game, before 2008 | none | 32 bytes, then the pixels |
| Far Cry 2 | 11, or 10 in an older form | at least 32 bytes, with a path in it, then a DDS file |
| Watch Dogs, Windows | 8F hexadecimal in the first game, 92 in Legion | 44 or 52 bytes, then a DDS file |
| Watch Dogs, Xbox 360 | not known | then big-endian pixels in the console's own order |

## What opens it

| Program | What it does |
|---|---|
| [JackAll](https://github.com/jbebe/farcry-sdk) | Takes the DDS file out and puts it back, for Far Cry 2. Written with the help of AI |
| [FarCry-ToolKit](https://github.com/muddpunch/FarCry-ToolKit) | Takes the DDS file out and puts a new one in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [.xbt, textures](https://github.com/jbebe/farcry-sdk/blob/1880592e4a7e2fb4471ed8f81c2d81e4c6adf3ce/docs/docs/file-formats/xbt.md), a description of the Far Cry 2 files, and [XbtTexture.cs](https://github.com/jbebe/farcry-sdk/blob/1880592e4a7e2fb4471ed8f81c2d81e4c6adf3ce/tools/JackAll/src/JackAll.Tools/Xbt/XbtTexture.cs), the reader that goes with it.
- [XbtDdsImporter.cs](https://github.com/muddpunch/FarCry-ToolKit/blob/80f4aad2de1db7042418f4311ebef32216adb6b6/Dunia.Formats/Textures/XbtDdsImporter.cs) and [XbtDdsExtractor.cs](https://github.com/muddpunch/FarCry-ToolKit/blob/80f4aad2de1db7042418f4311ebef32216adb6b6/Dunia.Formats/Textures/XbtDdsExtractor.cs), the code of FarCry-ToolKit.
- [Notes on Watch Dogs materials and textures](https://github.com/rehan-remade/universal-modder/blob/a34eae75732d7fd5e7810abde188063e72829525/knowledge/techniques/disrupt-material-bin-and-xbt-textures.md), written with AI.
- [A thread of 2007](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.bin%20.xbt%20.xba%20.xbg%20%20farcry%20file%20formats_2795.md) from the XeNTaX forum about the old Xbox files.

## Samples

None recorded yet.

## Original software

Made by Ubisoft for its own games. No public editor from Ubisoft was found.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md) is the picture inside.

## Technical specification

Numbers are little endian on Windows.

**Far Cry 2, version 11**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TBX` and a zero byte |
| 4 | 4 | version, 11 |
| 8 | 4 | size of this header, which is where the DDS file begins |
| 12 | 4 | flags: the low byte is a factor for the resolution, mostly 1; `100` hexadecimal means that no mipmap may be left out |
| 16 | 12 | a check value that the game doesn't use |
| 28 | | a path that ends with a zero byte, filled up to a multiple of 4 bytes |

Version 10 has only 4 bytes at offset 16, so the path begins at 20.

If the path is not empty, it names a second file, `<name>_mip0.xbt`. That file holds the largest size of the texture, twice as wide and twice as high, and the first file holds the rest.

**Watch Dogs**. The place of the header size is the same. The other fields differ:

| Offset | Meaning |
|---|---|
| 4 | version: `8F` or `92` hexadecimal |
| 8 | size of the header: 44 or 52 |
| 16 | a number for the kind of pixels: `01040401` for DXT5, `02000003` for BC7 |
| 25 | a byte for the mipmap level |
| 28 | a check value of the file's name or content |

**The old Xbox files**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | size of the pixels in bytes |
| 16 | 4 | kind of pixels |
| 20 | 4 | number of mipmaps |
| 24 | | not known, 1 or 6 |

The pixels begin at offset 32. In the thread's examples the sizes fit DXT1 for kind 16, DXT3 or DXT5 for 17 and 18, and six pictures with 32 bits a pixel, thus a cube, for kind 12 with a 6 at offset 24.

## Open questions and notes

- The thread of 2007 only says that the files come from a Far Cry game for the first Xbox. *Far Cry Instincts* and its sequel *Evolution* were the two on that console.
- The thread's writers didn't settle the kinds of pixels. The meaning above follows from the sizes that they list.
- Only one description was found for the Watch Dogs header. FarCry-ToolKit reads the header size at offset 8 too and leaves the rest alone.

## Sources

- Date: the thread of 2007.
- [Far Cry Instincts](https://en.wikipedia.org/wiki/Far_Cry_Instincts), Wikipedia, for the games on the first Xbox.
- [.xbt, textures](https://github.com/jbebe/farcry-sdk/blob/1880592e4a7e2fb4471ed8f81c2d81e4c6adf3ce/docs/docs/file-formats/xbt.md)
- [XbtTexture.cs](https://github.com/jbebe/farcry-sdk/blob/1880592e4a7e2fb4471ed8f81c2d81e4c6adf3ce/tools/JackAll/src/JackAll.Tools/Xbt/XbtTexture.cs)
- [XbtDdsImporter.cs](https://github.com/muddpunch/FarCry-ToolKit/blob/80f4aad2de1db7042418f4311ebef32216adb6b6/Dunia.Formats/Textures/XbtDdsImporter.cs)
- [XbtDdsExtractor.cs](https://github.com/muddpunch/FarCry-ToolKit/blob/80f4aad2de1db7042418f4311ebef32216adb6b6/Dunia.Formats/Textures/XbtDdsExtractor.cs)
- [Notes on Watch Dogs materials and textures](https://github.com/rehan-remade/universal-modder/blob/a34eae75732d7fd5e7810abde188063e72829525/knowledge/techniques/disrupt-material-bin-and-xbt-textures.md)
- [A thread of 2007](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.bin%20.xbt%20.xba%20.xbg%20%20farcry%20file%20formats_2795.md)
