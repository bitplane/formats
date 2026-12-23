---
id: spectrum-512
name: "Spectrum 512 (SPU, SPC, SPS)"
also_known_as: []
kinds: ["raster"]
extensions: ["spu", "spc", "sps"]
mime_types: []
platforms: ["Atari ST/STE"]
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
needs: ["original software"]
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

## Original software

None recorded yet.

## Related formats

- [Spectrum 512 Extended](../s/spectrum-512-extended.md): for more lines
- [Spectrum 512 Anispec](../s/spectrum-512-anispec.md): animations

## Technical specification

High byte first. The picture has 320x199 pixels. The Atari's first line cannot be used and is left empty. An uncompressed file has the screen in the first 32,000 bytes. Three sets of 16 colours for each line follow. Which set counts depends on the colour number and on how far along the line the pixel is. In the compressed kinds, the sizes of the packed pixels and colours are at 4 and 8. The pixels are ordered by bitplane before packing. Colours that are not used are left out.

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
