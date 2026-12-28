---
id: dynamix-palette
name: "Dynamix palettes (PAL, DPL, PPAL, PL98)"
also_known_as: ["Phoenix palette"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pal", "dpl", "spl", "ppl", "ipl"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Dynamix"]
first_released: ""
date_basis: "no source"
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

# Dynamix palettes (PAL, DPL, PPAL, PL98)

Colour tables of the games by Dynamix. Their pictures ([Dynamix pictures (BMP, SCR)](../d/dynamix-bmp.md), [Earthsiege DBM, DBA and DCI bitmaps](../e/earthsiege-dbm.md), [PBMP palette image](../p/pbmp-palette-image.md)) mostly have no palette of their own, so they can't be shown without one of these files. There are four forms, one after the other in time. The later ones also hold tables that say which colour to use in shade, in haze or behind glass.

## How to recognise it

| First bytes | Form |
|---|---|
| `PAL:` | the games before Earthsiege |
| hexadecimal 0F 00 28 00 or 02 00 28 00 | DPL of the Earthsiege games |
| `PPAL` | Phoenix palette |
| `PL98` | Starsiege and Starsiege: Tribes |

A file with the ending `.pal` or `.ppl` that starts with `RIFF` is an ordinary Microsoft palette. Dynamix's later games used those too.

## Versions and variants

Siege Studio's notes name the games it found each form in:

- **`PAL:`** A-10 Tank Killer, David Wolf Secret Agent, Die Hard, MechWarrior, F-14 Tomcat, Red Baron, Stellar 7, Heart of China, Nova 9, Aces of the Pacific, Aces Over Europe, Betrayal at Krondor, Aces of the Deep
- **DPL:** MetalTech: Earthsiege, MetalTech: Battledrome, Earthsiege 2
- **`PPAL`:** Front Page Sports: Ski Racing, A-10 Tank Killer 2: Silent Thunder. Game Extractor has it from Red Baron 3D, with the ending `.spl`.
- **`PL98`:** Starsiege, Starsiege: Tribes

## What opens it

| Program | What it does |
|---|---|
| [Siege Studio](https://github.com/open-siege/siege-studio) | reads all four forms |
| [TribesViewer](https://github.com/jamesu/TribesViewer) | reads `PPAL` and `PL98` |
| [earthsiege-cpp](https://github.com/Lost-Engines/earthsiege-cpp) | reads DPL with its shade tables; 4 of its 238 commits are marked as written with Claude |
| [herc-works-mdk](https://github.com/Subject9x/herc-works-mdk) | reads and writes the colours of DPL |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the shade table of `PPAL` as a picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Siege Studio, `PAL.md`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/pal/PAL.md): the forms and the games that use them
- [Siege Studio, `palette.cpp`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/pal/palette.cpp): code for all four forms
- [TribesViewer, `CommonData.cpp`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.cpp) and [`CommonData.h`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.h): `PPAL` and `PL98`, with the tables
- [earthsiege-cpp, `artwork.cpp`](https://github.com/Lost-Engines/earthsiege-cpp/blob/01e22c5cd7e590ff3de255a61c4ebfba35a844c4/src/resources/artwork.cpp): DPL with the shade tables
- [herc-works-mdk, `DynamixPaletteTransformer.java`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/ES2Core/src/main/java/org/hercworks/core/io/transform/common/DynamixPaletteTransformer.java): the colours of DPL
- [Game Extractor, `Viewer_VOL_VOL_SPL_PPAL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VOL_VOL_SPL_PPAL.java): `PPAL` as a picture
- [XeNTaX wiki backup, page "Red Baron 3D SPL"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): the parts of a `PPAL` file, also described as a picture

## Samples

None recorded yet.

## Original software

- [Rise of the Dragon](https://archive.org/details/000340-RiseOfTheDragon), Dynamix, floppy images, for DOS
- [Betrayal at Krondor, demo](https://archive.org/details/msdos_KRONDORZ_shareware), Dynamix, for DOS
- [Earthsiege, demo](https://archive.org/details/esdemo-eng), Dynamix, December 1994, for DOS
- [Earthsiege](https://archive.org/details/earthsiege-1996-sierra-online-ms-dos-cd-rom), the CD-ROM in the edition of 1996, for DOS, with a demo of Earthsiege 2
- [Earthsiege 2](https://archive.org/details/earthsiege2-dynamixsierra-pc), 1996, for Windows

## Related formats

- [PBMP palette image](../p/pbmp-palette-image.md): says with a number which palette of a `PL98` file it needs
- [Earthsiege DBM, DBA and DCI bitmaps](../e/earthsiege-dbm.md): the pictures that go with DPL
- [Dynamix pictures (BMP, SCR)](../d/dynamix-bmp.md): the pictures that go with `PAL:`

## Technical specification

Numbers have the low byte first.

**`PAL:`** The four letters, a 3-byte size and 1 more byte. Blocks follow, each with four letters and a 4-byte size: `VGA:` has 3 bytes per colour (red, green, blue, each 0 to 63), `EGA:` and `CGA:` have the colours for the older cards.

**DPL**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | hexadecimal 0F 00 28 00, or 02 00 28 00 |
| 4 | 4 | size of the rest |
| 8 | 4 | number of colours |
| 12 | 4 each | colours: red, green, blue (each 0 to 63), and one byte that is 1 for a solid colour |

Then the number of shade tables (4 bytes). Each has its length (2 bytes) and then that many colour numbers of 2 bytes, for the steps of one colour from one end of its shades to the other.

**`PPAL`** The four letters and the size of the rest. Parts with a name of four letters and a 4-byte size follow:

| Part | Content |
|---|---|
| `head` | 4 bytes: version (3 or 7), 2 unknown, and the number s of the shades: there are 2 to the power of s |
| `info` | optional, not explained |
| `data` | 1,024 bytes: 256 colours of 4 bytes, red, green, blue and one more |
| `pspl`, `ptpl`, `hzpl` | tables of colour numbers; only their names and sizes are read by Siege Studio |

In the file of Red Baron 3D, `pspl` has 2 bytes and then rows of 256 bytes: for each of the 256 colours the number of the colour to use at that step.

**`PL98`** has no size after its letters. The header is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PL98` |
| 4 | 4 | number of palettes |
| 8 | 4 | s: there are 2 to the power of s shades |
| 12 | 4 | number of haze steps |
| 16 | 4 | colour of the haze |
| 20 | 32 | one bit for each of the 256 colours: may it be used as a match |

For each palette follow 256 colours of 4 bytes (red, green, blue, flags), its number (4 bytes) and its type (4 bytes): 0 without tables, 1 shade and haze, 2 translucent, 3 colour quant, 4 alpha quant, 5 additive quant, 6 additive, 7 subtractive quant, 8 subtractive.

After all palettes come the tables, first the colour tables of every palette in turn, then the rest:

1. type 1: 256 × shades × (haze steps + 1) bytes; types 2, 6 and 8: 65,536 bytes, one for each pair of colours
2. for each palette of type 1, 2, 6 or 8: 256 bytes of colour numbers and 4 × 256 floating-point numbers of 4 bytes (red, green, blue, opacity)
3. the same for each palette of type 0

The file ends with a byte that says whether weights follow (256 floating-point numbers, then the first and the last colour they are for) and one more number of 4 bytes.

## Open questions and notes

- For palettes of type 0, TribesViewer counts 256 bytes more than it gives a meaning to.
- TribesViewer's comment says the shade table comes before the haze tables; its code takes the haze tables first.
- Game Extractor reads the colours of `PPAL` as blue, green, red, while the wiki, TribesViewer and Siege Studio have red first.
- Game Extractor's `.spl` picture of Red Baron 3D is the shade table of a palette, not a drawing.

## Sources

- Date: no source
- [Siege Studio, `PAL.md`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/pal/PAL.md)
- [Siege Studio, `palette.cpp`](https://github.com/open-siege/siege-studio/blob/4dc5e31441fc33cfdcdac68f18f6e7fc5541ed3e/siege-modules/content/siege-content-3space/src/pal/palette.cpp)
- [TribesViewer, `CommonData.cpp`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.cpp)
- [`CommonData.h`](https://github.com/jamesu/TribesViewer/blob/f18bb91ca1398929685b6fec12499f477531729b/TribesViewer/CommonData.h)
- [earthsiege-cpp, `artwork.cpp`](https://github.com/Lost-Engines/earthsiege-cpp/blob/01e22c5cd7e590ff3de255a61c4ebfba35a844c4/src/resources/artwork.cpp)
- [herc-works-mdk, `DynamixPaletteTransformer.java`](https://github.com/Subject9x/herc-works-mdk/blob/1f66699118d4c0032259e8db708b5bfed50f44c7/ES2Core/src/main/java/org/hercworks/core/io/transform/common/DynamixPaletteTransformer.java)
- [Game Extractor, `Viewer_VOL_VOL_SPL_PPAL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VOL_VOL_SPL_PPAL.java)
- [XeNTaX wiki backup, page "Red Baron 3D SPL"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
