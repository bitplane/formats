---
id: prism-paint
name: "Prism Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["pnt", "tpi"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Prism Paint"
  pronom: ["fmt/1732"]
  wikidata: []
  loc: []
  dexvert: ["prismPaint"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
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

## Samples

- <http://cd.textfiles.com/atarilibrary/atari_cd06/GRAPHICS/PICS/BACKDROP/>
- <http://cd.textfiles.com/geminiatari/ZIP/TT/> (see the [index](http://cd.textfiles.com/geminiatari/ZIP/TT/00_INDEX.TXT))
- <http://cd.textfiles.com/atarilibrary/atari_cd08/TT/TTPAINT/SOURCE/> (uncompressed)
- <http://cd.textfiles.com/suzybatari2/picmanip/pic_r2z/stis2/>
- [dexvert samples: prismPaint](https://sembiance.com/fileFormatSamples/image/prismPaint/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): another Atari picture format

## Technical specification

High byte first. A 128-byte header gives the number of colours, width, height, bits per pixel and compression (0 none, 1 PackBits). The palette follows, three 16-bit numbers from 0 to 1000 per colour, in the order used by the Atari's VDI graphics library. Up to 8 bits per pixel the picture is stored in planes. 16 and 24-bit pixels are stored whole.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Prism_Paint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 648
- [dexvert: `src/format/image/prismPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/prismPaint.js)
- [recoil: `recoil.fu` line 15084](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15084)
- <https://temlib.org/AtariForumWiki/index.php/TruePaint/Prism_Paint_file_format>
