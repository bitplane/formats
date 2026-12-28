---
id: koei-tecmo-g1t
name: "G1T texture (Koei Tecmo)"
also_known_as: ["GT1G", "G1TG"]
kinds: ["texture"]
extensions: ["g1t", "gt1"]
mime_types: []
platforms: ["PlayStation 3", "Xbox 360", "Wii U", "Nintendo 3DS", "PlayStation Vita", "PlayStation 4", "Windows", "Nintendo Switch"]
developers: ["Koei Tecmo", "Gust"]
first_released: "<=2010"
date_basis: "sourced limit: the year of Fist of the North Star: Ken's Rage, on its page at archive.org"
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

# G1T texture (Koei Tecmo)

The texture file of games by Koei Tecmo and Gust, used on nearly every console from the PlayStation 3 on: Nioh, Fist of the North Star: Ken's Rage, Ninja Gaiden Sigma, Hyrule Warriors, the Atelier games and many more. A file holds one or more textures. The pixels are in the order of the graphics chip of each console.

## How to recognise it

Begins with the text `GT1G` if numbers have the low byte first, or `G1TG` if they have the high byte first. Four digits of the version follow, such as `0500`, `0600` or `1600` after `GT1G`. After `G1TG` they are turned round, `0060`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gust tools](https://github.com/VitaSmith/gust_tools) (Windows, Linux, macOS) | unpack a file to DDS pictures and put it together again |
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/KoeiTecmo/plugin_koei_tecmo/Images/G1t.cs) (Windows, Linux, macOS) | shows, exports and replaces the pictures |
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/HyruleWarriors/G1T/G1TFile.cs) (Windows) | shows and exports the pictures (Switch, Wii U) |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/G1TG.cs) (Windows) | converts files with the high byte first to PNG |
| [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_G1T_G1TG_2_G1TTEX.java) (Windows, Linux, macOS) | shows and converts the pictures of three games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gust tools, `gust_g1t.c`](https://github.com/VitaSmith/gust_tools/blob/35f655c42dff052f0a1b49331611fd5a71a15ae0/gust_g1t.c): the fullest reader, with the list of consoles
- [Kuriimu2, `G1t.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/KoeiTecmo/plugin_koei_tecmo/Images/G1t.cs) and [`G1tSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/KoeiTecmo/plugin_koei_tecmo/Images/G1tSupport.cs)
- [Switch Toolbox, `G1TFile.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/HyruleWarriors/G1T/G1TFile.cs)
- [Scarlet, `G1TG.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/G1TG.cs)
- Game Extractor, viewers for [Nioh](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_G1T_G1TG_G1TTEX.java), [Fist of the North Star](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_G1T_G1TG_2_G1TTEX.java) and [Ninja Gaiden Sigma](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GT1G0600_GT1G0600_GT1G0600TEX.java)
- [Reverse Engineering Wiki, Fairy Tail G1T](https://rewiki.miraheze.org/wiki/Fairy_Tail_G1T): only the signature

## Samples

None recorded yet.

## Original software

- [Fist of the North Star: Ken's Rage, demo](https://archive.org/details/d-25-ac-3-b-7419-a-8-a-5-e-5-d-13-ef-325-ec-2-ed-0-dbc-0-c-6-c-5-b-4-b) (Xbox 360)
- [Fist of the North Star: Ken's Rage](https://archive.org/details/fist-of-the-north-star-kens-rage.-7z) (2010, PlayStation 3). Changed copy: it is set up for the emulator RPCS3; no unchanged copy of the full game was found
- [Fist of the North Star: Ken's Rage 2](https://archive.org/details/fist-of-the-north-star-kens-rage-2.7z)
- [Atelier Sophie: The Alchemist of the Mysterious Book](https://archive.org/details/Atelier_Sophie_The_Alchemist_of_the_Mysterious_Book_CSF) (Gust, Windows): the files from Steam, build 4737285
- [Atelier Firis: The Alchemist and the Mysterious Journey](https://archive.org/details/Atelier_Firis_The_Alchemist_and_the_Mysterious_Journey_CSF) (Gust, Windows): the files from Steam, build 2357263
- [Hyrule Warriors Legends, European demo](https://archive.org/details/LNZ-CTR-BZHP-EUR) (2016, Nintendo 3DS): the cartridge for shops
- [Hyrule Warriors, demo](https://archive.org/details/wii-u-kiosk-demo-update-hyrule-warriors-de-12bfd3f7) (2014, Wii U): the disc for shops
- [Hyrule Warriors Legends](https://archive.org/details/hyrule-warriors-legends-usa-decrypted.-3ds) (Nintendo 3DS). Changed copy: it is decrypted; no copy of the full game described as unchanged was found

None of them was opened for this page.

## Related formats

- [KSLT texture atlas (Koei Tecmo)](../k/koei-tecmo-kslt.md): another texture file of the same maker

## Technical specification

Numbers have 4 bytes, in the byte order that the signature tells.

| Offset | Meaning |
|---|---|
| 0x00 | signature |
| 0x04 | version, 4 digits |
| 0x08 | size of the file |
| 0x0C | size of the header with the table of flags |
| 0x10 | number of textures |
| 0x14 | console |
| 0x18 | size of extra data |
| 0x1C | flags, one number for each texture |

At the end of the header, the place given at 0x0C, stands a number for each texture: where it begins, counted from that same place.

| Console | | Console | |
|---|---|---|---|
| 0 | PlayStation 2 | 7 | Android |
| 1 | PlayStation 3 | 8 | iOS |
| 2 | Xbox 360 | 9 | Wii U |
| 3 | Wii | 10 | Windows |
| 4 | DS | 11 | PlayStation 4 |
| 5 | 3DS | 12 | Xbox One |
| 6 | PlayStation Vita | 16 | Switch |

A texture begins with 8 bytes:

| Offset | Low byte first | High byte first |
|---|---|---|
| 0x00 | high 4 bits: number of mipmaps, with the picture itself. Low 4 bits: the same for depth, by the name in the Gust tools | the other way round |
| 0x01 | format | the same |
| 0x02 | high 4 bits: power of two of the height. Low 4 bits: of the width | the other way round |
| 0x03 | 5 bytes of flags. In each byte the two halves have changed places | 5 bytes of flags |
| 0x07 | the last of these: not 0 if extra data follows | the same |

If byte 7 isn't 0, a number of 4 bytes follows, the size of the extra data with this number: 12, 16 or 20. In the longer ones the number at offset 12 is the real width and the one at 16 the real height, for pictures whose sides aren't powers of two. Then come the pixels, the largest picture first.

One of the flags means that the height has to be doubled.

| Format | Pixels |
|---|---|
| 0x00, 0x01, 0x02 | 32 bits. The order of the four bytes depends on the console |
| 0x03 | 64 bits, 16 for each part |
| 0x04 | 128 bits, 32 for each part |
| 0x06, 0x07, 0x08 | DXT1, DXT3, DXT5 |
| 0x09 | 32 bits, in the order of the graphics chip |
| 0x10, 0x11, 0x12 | DXT1, DXT3, DXT5 in the order of the graphics chip (Vita) |
| 0x3B, 0x3C, 0x3D | 16 bits: 5, 6 and 5; 5, 5, 5 and 1; 4 for each part (3DS) |
| 0x44, 0x45 | 4 bits of alpha, 24 bits (3DS) |
| 0x47, 0x48 | ETC1, ETC1 with alpha (3DS) |
| 0x59, 0x5A, 0x5B | DXT1, DXT3, DXT5 |
| 0x5C, 0x5D, 0x5E, 0x5F | BC4, BC5, BC6H, BC7 |
| 0x60, 0x61, 0x62 | DXT1, DXT3, DXT5 in the order of the graphics chip (PlayStation 4) |
| 0x66 | BC7 in the order of the graphics chip |
| 0x72 | BC7 |

On the Xbox 360 the two bytes of each pair have changed places in the DXT formats.

## Open questions and notes

- The readers don't agree on everything. Gust tools read 0x3C as 4 bits for each part, Kuriimu2 as 5, 5, 5 and 1. For 0x5F Kuriimu2 has 32 bits on the PlayStation. Switch Toolbox reads 0x5D as BC5, and the authors of the Gust tools left it out.
- Game Extractor shows 0x5B in Nioh as DXT3, where all others have DXT5. It also takes the width from the high half of byte 2 there. The others do that only if the high byte comes first.

## Sources

- Date: [archive.org](https://archive.org/details/fist-of-the-north-star-kens-rage.-7z) gives 2010 for Fist of the North Star: Ken's Rage
- [Gust tools, `gust_g1t.c`](https://github.com/VitaSmith/gust_tools/blob/35f655c42dff052f0a1b49331611fd5a71a15ae0/gust_g1t.c)
- [Kuriimu2, `G1t.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/KoeiTecmo/plugin_koei_tecmo/Images/G1t.cs)
- [`G1tSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/KoeiTecmo/plugin_koei_tecmo/Images/G1tSupport.cs)
- [Switch Toolbox, `G1TFile.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/HyruleWarriors/G1T/G1TFile.cs)
- [Scarlet, `G1TG.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/G1TG.cs)
- [Nioh](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_G1T_G1TG_G1TTEX.java)
- [Fist of the North Star](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_G1T_G1TG_2_G1TTEX.java)
- [Ninja Gaiden Sigma](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GT1G0600_GT1G0600_GT1G0600TEX.java)
- [Reverse Engineering Wiki, Fairy Tail G1T](https://rewiki.miraheze.org/wiki/Fairy_Tail_G1T)
