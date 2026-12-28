---
id: volition-peg
name: "Volition PEG textures (CPEG and GPEG)"
also_known_as: ["CVBM", "GVBM", "Volition packed textures"]
kinds: ["raster", "texture", "document, catalogue or container", "animation"]
extensions: ["cpeg_pc", "gpeg_pc", "cvbm_pc", "gvbm_pc", "cpeg", "gpeg", "cvbm", "gvbm", "cvbh", "gvbh"]
mime_types: []
platforms: ["Windows", "Xbox 360", "PlayStation 3"]
developers: ["Volition"]
first_released: "<=2008"
date_basis: "sourced limit: a prototype of Saints Row 2 of 15 August 2008"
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

# Volition PEG textures (CPEG and GPEG)

Texture collections of the games by Volition, such as Saints Row 2, Red Faction Guerrilla, Red Faction Armageddon and Saints Row: The Third. They come as two files with the same name: one has the list (`.cpeg_`, `.cvbm_` or `.peg_` and the computer), the other has only the pixels (`.gpeg_`, `.gvbm_` or `.g_peg_`). The pictures have names, which often end in `.tga`, but none of them is a TGA file.

## How to recognise it

The list file starts with `GEKV`, followed by the version as a 2-byte number: 8, 10 or 13. In files with the high byte first the letters are `VKEG`. The pixel file has no signature. [Red Faction 2 PEG textures](../r/red-faction-2-peg.md) has the same letters, but a version stored in 4 bytes and the pixels in the same file.

## Versions and variants

| Version | Games |
|---|---|
| 8 | not named by the reader |
| 10 | Saints Row 2 and probably the Red Faction games after it |
| 13 | Saints Row: The Third: Remastered |

The part of the ending after the underscore names the computer, for example `.peg_pc`. The remastered game has the endings without it. Which games use version 10 comes from the list of kinds of pixels, which names Saints Row 2, Red Faction Guerrilla and Red Faction Armageddon but no version.

## What opens it

| Program | What it does |
|---|---|
| [Gibbed.Volition](https://github.com/gibbed/Gibbed.Volition) | its `Gibbed.Volition.ConvertPEG` writes the pictures of the versions 10 and 13 as PNG, or as raw data if it doesn't know the kind of pixels |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files of Saints Row: The Third: Remastered (version 13) and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gibbed.Volition, `PegFileV8.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/PegFileV8.cs), [`PegFileV10.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/PegFileV10.cs) and [`PegFileV13.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/PegFileV13.cs): the headers
- [Gibbed.Volition, `FrameV8.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/FrameV8.cs), [`FrameV10.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/FrameV10.cs) and [`FrameV13.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/FrameV13.cs): the entries
- [Gibbed.Volition, `PixelFormat.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/PixelFormat.cs): the kinds of pixels, with the games that support them
- [Game Extractor, `Plugin_GPEG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GPEG.java): the list of version 13
- [Game Extractor, `Viewer_GPEG_TGA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GPEG_TGA.java): the pixels

## Samples

None recorded yet.

## Original software

- [Red Faction: Guerrilla](https://archive.org/details/redump_disc_89075), PlayStation 3, European disc
- [Saints Row 2](https://archive.org/details/SaintsRow2Aug152008prototype), prototype of 15 August 2008
- [Red Faction: Armageddon](https://archive.org/details/RedFactionArmageddon20110317), Xbox 360, prototype of 17 March 2011

## Related formats

- [Red Faction 2 PEG textures](../r/red-faction-2-peg.md): the older form in one file
- [Red Faction VBM](../r/red-faction-vbm.md): the pictures of the first Red Faction

## Technical specification

Numbers have the low byte first when the file starts with `GEKV`, and the high byte first when it starts with `VKEG`.

**Header of the versions 10 and 13:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 2 | version |
| 6 | 2 | computer: 0 = PC, 1 = PlayStation 2, 2 = PlayStation 3, 3 = Xbox, 4 = Xbox 360 |
| 8 | 4 | length of this file |
| 12 | 4 | length of the pixel file |
| 16 | 2 | number of pictures |
| 18 | 2 | 0 |
| 20 | 2 | number of frames of all pictures together |
| 22 | 1 | 16, meaning not known |
| 23 | 1 | 0 |

The entries follow: for each picture one entry for its first frame, then one for each further frame. The frame count of a further frame is always 1. After the last entry come the names of the pictures, each ending with a zero byte.

**Entry:**

| Version 10 | Version 13 | Size | Meaning |
|---|---|---|---|
| 0 | 0 | 4 | place of the pixels in the pixel file (followed by 4 zero bytes in version 13) |
| 4 | 8 | 2 | width |
| 6 | 10 | 2 | height |
| 8 | 12 | 2 | kind of pixels |
| 10 | 14 | 6 | meaning not known |
| 16 | 20 | 2 | number of frames |
| 18 | 22 | 2 | flags: 8 = cube texture, the others aren't known |
| 20 | 24 | 4 (10) or 8 (13) | filled in by the game while it runs |
| 24 | 32 | 2 | meaning not known; 0 in version 13 |
| 26 | 34 | 1 | delay between frames, probably |
| 27 | 35 | 1 | number of sizes (mipmaps) |
| 28 | 36 | 4 | number of bytes of the pixels |
| 32 | 40 | 16 (10) or 32 (13) | filled in by the game while it runs |

An entry has 48 bytes in version 10 and 72 bytes in version 13.

**Kinds of pixels:**

| Number | Pixels |
|---|---|
| 400 | DXT1 |
| 401 | DXT3 |
| 402 | DXT5 |
| 403 | 16 bits: 5 red, 6 green, 5 blue |
| 404 | 16 bits: 1 opacity and 5 for each colour |
| 405 | 16 bits: 4 opacity and 4 for each colour |
| 406 | 24 bits |
| 407 | 32 bits: blue, green, red, opacity as bytes |
| 408 | V8U8, for bump maps |
| 409 | CxV8U8, for bump maps |
| 410 | 8 bits of opacity |
| 411 | BC5 (only in Game Extractor) |
| 603 | not known, perhaps for the Xbox 360 |

Rows go from top to bottom, and apart from the block formats (DXT and BC5) nothing is packed.

## Open questions and notes

- Version 8 isn't clear. Gibbed's reader takes no length of the pixel file from the header, reads the number of pictures at offset 12, and leaves out two unknown fields of the entry that its own writer stores. The converter doesn't use that class.
- In version 13 the reader stops 8 bytes later than its writer's list of zero fields suggests, and Game Extractor also counts 72 bytes for an entry.
- Gibbed's comment says that some files of Saints Row 2 seem to have been saved with wrong frame counts.
- Files of The Punisher with the ending `.ceg` have the same four letters with a version of 4 bytes (1) and another list. [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_CEG_GEKV.java) reads them.

## Sources

- Date: [Saints Row 2, prototype](https://archive.org/details/SaintsRow2Aug152008prototype), 15 August 2008, on archive.org
- [Gibbed.Volition, `PegFileV8.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/PegFileV8.cs)
- [`PegFileV10.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/PegFileV10.cs)
- [`PegFileV13.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/PegFileV13.cs)
- [Gibbed.Volition, `FrameV8.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/FrameV8.cs)
- [`FrameV10.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/FrameV10.cs)
- [`FrameV13.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/FrameV13.cs)
- [Gibbed.Volition, `PixelFormat.cs`](https://github.com/gibbed/Gibbed.Volition/blob/5f921fa3e4f510977939e3342360dcf89ea92150/projects/Gibbed.Volition.FileFormats/Peg/PixelFormat.cs)
- [Game Extractor, `Plugin_GPEG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GPEG.java)
- [Game Extractor, `Viewer_GPEG_TGA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GPEG_TGA.java)
