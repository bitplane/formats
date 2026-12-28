---
id: prism-paint
name: "Prism Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["pnt", "tpi"]
mime_types: []
platforms: ["Atari ST", "Atari TT", "Atari Falcon"]
developers: ["Lexicor Software"]
first_released: "<=1991"
date_basis: "sourced limit: the demo program of Prism Paint is dated March 1991"
registry_ids:
  just_solve: "Prism Paint"
  pronom: ["fmt/1732"]
  wikidata: []
  loc: []
  dexvert: ["prismPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# Prism Paint

PNT is a raster graphics format associated with the Prism Paint program for Atari (ST or Falcon?) computers. It usually uses [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression.

It is probably the same as TruePaint TPI format.

## How to recognise it

Files begin with `'P' 'N' 'T' 0x00`.

Names other tools give it: `Prism Paint bitmap`, `deark: prismpaint`.

## Versions and variants

Only one version is known. TruePaint writes only uncompressed files; Prism Paint asks each time whether to compress.

## What opens it

| Program | What it does |
|---|---|
| deark | reads |
| abydosconvert | decodes the picture |
| RECOIL | reads, any size and depth, packed or not; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Atari ST Plus Picture Viewer](https://web.archive.org/web/20140209022101/http://www.walbeehm.com/download/) (Windows binary) (2014 archive)

## Documentation

- [AtariForumWiki: TruePaint/Prism Paint file format](https://temlib.org/AtariForumWiki/index.php/TruePaint/Prism_Paint_file_format)
- [RECOIL: `DecodeFalconPnt`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15085): the checks of a reader

## Samples

- <http://cd.textfiles.com/atarilibrary/atari_cd06/GRAPHICS/PICS/BACKDROP/>
- <http://cd.textfiles.com/geminiatari/ZIP/TT/> (see the [index](http://cd.textfiles.com/geminiatari/ZIP/TT/00_INDEX.TXT))
- <http://cd.textfiles.com/atarilibrary/atari_cd08/TT/TTPAINT/SOURCE/> (uncompressed)
- <http://cd.textfiles.com/suzybatari2/picmanip/pic_r2z/stis2/>
- [dexvert samples: prismPaint](https://sembiance.com/fileFormatSamples/image/prismPaint/)
- On the disc of [Lexicor Phase IV](https://archive.org/details/lexicor-phase-iv): `PICSW7/SANTA.PNT`, December 1990, and `ANIMAT.FLM/BIRD.PNT`, March 1991

## Original software

- Prism Paint, on [Lexicor Phase IV Limited Edition CD](https://archive.org/details/lexicor-phase-iv), Atari ST and TT, 1995, by the maker: `DASRENDE.RKT/PRISMPNT/PRISMPNT.PRG` of February 1992, and the demo `DASRENDE.RKT/PLAYER/FLM/PRISMDEM.PRG` of March 1991
- TruePaint, on [TCE Falcon 030 Power CD 1](https://archive.org/details/atarist-tce-f030-powercd-1), Atari Falcon, 1997: `TRUEPAIN.ARJ` in `ANWENDER/GFX_PROG/PAINTING/FULLVERS`
- [Brushworks TT](http://cd.textfiles.com/atarilibrary/atari_cd08/TT/TTPAINT/), Tony Barker, Moving Pixels, Atari TT, 1995: another drawing program that uses `.PNT` files, with its [manual](http://cd.textfiles.com/atarilibrary/atari_cd08/TT/TTPAINT/README.DOC)

## Related formats

- [DEGAS](../d/degas-image.md): another Atari picture format

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PNT` and a byte 0 |
| 4 | 2 | version, 0x0100 |
| 6 | 2 | number of colours in the palette; there may be some with 16 or 24 bits per pixel too. RECOIL refuses more than 256 |
| 8 | 2 | width in pixels |
| 10 | 2 | height in pixels |
| 12 | 2 | bits per pixel |
| 14 | 2 | 0 plain, 1 packed |
| 16 | 4 | size of the picture data in bytes before packing, with the width rounded up to a multiple of 16 |
| 20 | 108 | 0 |
| 128 | 6 per colour | palette: red, green and blue, 2 bytes each from 0 to 1000, in the order of VDI, the Atari's graphics library |

Then comes the picture, from the top row down. Every row is filled up to a multiple of 16 pixels.

- Up to 8 bits per pixel: for each 16 pixels one number of 2 bytes for each bit layer, the lowest layer first.
- 16 bits: a number of 2 bytes for each pixel, with red in the 5 highest bits, then 6 bits of green and 5 of blue.
- 24 bits: a byte each for red, green and blue.

Packed data is PackBits: a control byte from 0 to 127 is followed by that many bytes plus 1 to take as they are, and one from 129 to 255 repeats the next byte 257 less the control byte times. Each bit layer of a row is packed on its own, its bytes in a line. Pictures with 16 or 24 bits are packed as if they had 16 or 24 bit layers: first every 16th (or 24th) unit of 2 bytes of the row beginning with the first, then those beginning with the second, and so on.

## Open questions and notes

None recorded yet.

## Sources

- Date, maker, platforms: [Lexicor Phase IV Limited Edition CD at archive.org](https://archive.org/details/lexicor-phase-iv), with the dates in its file list
- Platforms: [AtariUpToDate: Prism Paint](https://atariuptodate.de/en/566/prism-paint)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Prism_Paint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 648
- [dexvert: `src/format/image/prismPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/prismPaint.js)
- [recoil: `recoil.fu` line 15084](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15084)
- <https://temlib.org/AtariForumWiki/index.php/TruePaint/Prism_Paint_file_format>
- [RECOIL: `DecodeFalconPnt`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15085)
