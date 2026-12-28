---
id: spectrum-512
name: "Spectrum 512 (SPU, SPC, SPS)"
also_known_as: []
kinds: ["raster"]
extensions: ["spu", "spc", "sps"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Trio Engineering"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Spectrum 512 formats"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["spectrum512U", "spectrum512C", "spectrum512S"]
opened_by: "library"
status: researched
needs: []
---

# Spectrum 512 (SPU, SPC, SPS)

Pictures from Spectrum 512, a paint program for the Atari ST by Trio Engineering. The program changes the colours three times in every line, so a picture can have up to 512 colours instead of 16.

## How to recognise it

| Kind | How to tell |
|---|---|
| `.spu` | no signature; the file is 51,104 bytes long |
| `.spu`, enhanced | the same length, and starts with `5BIT` |
| `.spc` | starts with `53 50 00 00` (`SP`) |
| `.sps` | starts with `53 50 00 00` too; only the extension tells it from `.spc` |

## Versions and variants

| Kind | Extension | What is special |
|---|---|---|
| Uncompressed | `.spu` | |
| Enhanced | `.spu` | 5 bits for each colour value; old viewers can still show it; by Sascha Springer |
| Compressed | `.spc` | run-length coding |
| Smooshed | `.sps` | packs better; two ways to order the pixels |

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| RECOIL | reads all kinds; no writing |
| deark | decodes the picture |
| netpbm sputoppm | reads `.spu`; `spctoppm` reads `.spc` and `ppmtospu` writes `.spu` |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Spectrum 512 file format](https://temlib.org/AtariForumWiki/index.php/Spectrum_512_file_format)
- [Enhanced](https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Enhanced_file_format), [Compressed](https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Compressed_file_format) and [Smooshed](https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Smooshed_file_format)
- [Spectrum 512 Manual](https://archive.org/details/spectrum-512-manual-1987), 1987

## Samples

- [Spectrum 512 pictures on a Gemini Atari disc](http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/SPECPICS/): `.spc` and `.sps`
- [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23), in `Atari_ST_TOSEC_2012_04_23.zip`: `Spectrum 512 Picture Collection Disk 1 (19xx)(-).zip` (502,740 bytes) and `Disk 2` (479,891 bytes), in the folder `Atari ST [TOSEC]/Compilations/Applications`

## Original software

- [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23): in `Atari_ST_TOSEC_2012_04_23.zip`, folder `Atari ST [TOSEC]/Applications/[ST]`: `Spectrum 512 (1987)(Antic Software).zip` (77,050 bytes) and `Spectrum 512 v1.01 (1987)(Antic Software).zip` (360,843 bytes)

## Related formats

- [Spectrum 512 Extended](../s/spectrum-512-extended.md): for more lines
- [Spectrum 512 Anispec](../s/spectrum-512-anispec.md): animations

## Technical specification

High byte first. The picture has 320x199 pixels. The Atari's first line cannot be used and is left empty. An uncompressed file has the screen in the first 32,000 bytes. Three sets of 16 colours for each of the 199 lines follow, 96 bytes for a line. Which set counts depends on the colour number c and on how far along the line the pixel is. The change is at x1 = 10 × c + 1 for even c, and at 10 × c - 5 for odd c. The first set counts for x < x1, the second from x1 on, the third from x1 + 160 on.

In the compressed kinds, the sizes of the packed pixels and colours are at 4 and 8, 4 bytes each. The pixels start at 12 and the colours right after them.

`.spc`: a byte below 128 says that byte + 1 plain bytes follow. From 128 on, the next byte is repeated 258 - byte times. The unpacked data has 31,840 bytes: all 199 lines of the lowest bit plane, then the next plane, and so on. Then come the 597 sets of colours. Each has a 2-byte number, in which the lowest bit stands for colour 0 and bit 14 for colour 14, and 2 bytes for each colour whose bit is set. The others are black. Some files have bit 15 set though no colour follows.

`.sps`: a byte below 128 says that the next byte is repeated byte + 3 times. From 128 on, byte - 127 plain bytes follow. If the lowest bit of the last byte of the file is 1, the data has the same order as in `.spc`. If it is 0, each plane is stored in columns, one byte wide and 199 lines high, from left to right. The colours are a stream of bits, highest first: for each set 14 bits for colours 1 to 14, the highest for colour 1, and 9 bits (3 each for red, green, blue) for each colour whose bit is set.

## Open questions and notes

- the plugin covers .spu and .spc, not .sps

## Sources

- Date: <https://archive.org/details/spectrum-512-manual-1987>
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 713
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/spectrum512U.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/spectrum512U.js)
- [dexvert: `src/format/image/spectrum512S.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/spectrum512S.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 420
- <https://temlib.org/AtariForumWiki/index.php/Spectrum_512_file_format>
- <https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Enhanced_file_format>
- <https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Compressed_file_format>
- <https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Smooshed_file_format>
- <http://fileformats.archiveteam.org/wiki/Spectrum_512_formats>
