---
id: delmpaint
name: "DelmPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["del", "dph"]
mime_types: []
platforms: ["Atari Falcon"]
developers: ["Mr. Coke (The Independent)"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "DelmPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# DelmPaint

DelmPaint is a paint program for the Atari Falcon by Mr. Coke of The Independent, a demo-scene coder. `.del` is its packed 256-colour picture; `.dph` is a larger one, 640 by 480.

## How to recognise it

Extensions `.del` and `.dph`. No signature. The file starts with packed block sizes as 4-byte big-endian numbers: two of them in a `.del`, ten in a `.dph`.

## Versions and variants

| Extension | Picture | Source |
|---|---|---|
| `.del` | 256 colours, 320 by 240 on VGA or 320 by 200 on TV | program manual, RECOIL |
| `.dph` | 640 by 480, 256 colours | RECOIL |

The manual of an early version warns that `.del` might change in the next version. No older layout was found described.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both kinds; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Program manual](http://cd.textfiles.com/crawlycrypt2/falcon/graphics/delmpain/delmanua.txt) (text): says `.del` uses the Crack Art packer
- [DelmPaint v4.0 on Delta Labs disk DL 151](https://www.deltalabs.biz/atari-pd-serie-dl-151.htm)
- [Atari-Forum Wiki: DelmPaint](https://temlib.org/AtariForumWiki/index.php/DelmPaint_file_format): both kinds, packed and unpacked

## Samples

- [dexvert samples: delmPaint](https://sembiance.com/fileFormatSamples/image/delmPaint/)

## Original software

- [DelmPaint](http://cd.textfiles.com/crawlycrypt2/falcon/graphics/delmpain/) (textfiles.com), Falcon only; writes `.del`
- DelmPaint 4.0 is on [Delta Labs disk DL 151](https://www.deltalabs.biz/atari-pd-serie-dl-151.htm)

## Related formats

- [Crack Art](../c/crack-art.md): same compression

## Technical specification

Big-endian. From RECOIL:

- A table of packed block sizes, then the blocks. Each block unpacks to 32,000 bytes with the Crack Art method.
- `.del`: three blocks; the size of the third is not stored, it runs to the end of the file. They unpack to a 256-colour Falcon palette of 1,024 bytes and eight bitplanes.
- `.dph`: ten blocks. After the palette come four 320 by 240 quarters: top left, top right, bottom left, bottom right.

By the Atari-Forum Wiki, a `.del` file starts with the packed lengths of the first two blocks, 4 bytes each. The colours have 4 bytes: red, green, 0, blue. A `.del` picture can be 320 × 200 or 320 × 240, and a `.dph` picture 640 × 400 or 640 × 480; nothing in the file says which, so the bigger size is assumed.

## Open questions and notes

- The wiki says once that a `.dph` file has 11 blocks. RECOIL reads 10, and the size of the unpacked picture (308,224 bytes) also needs 10.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DelmPaint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DelmPaint), CC0
- [DelmPaint manual](http://cd.textfiles.com/crawlycrypt2/falcon/graphics/delmpain/delmanua.txt)
- [RECOIL: `recoil.fu` line 14745](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14745) (`DecodeDel`, `DecodeDph`) and [RECOIL: `recoil.fu` line 1908](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1908) (`UnpackDel`)
- [DelmPaint v4.0 on Delta Labs disk DL 151](https://www.deltalabs.biz/atari-pd-serie-dl-151.htm)
- [Atari-Forum Wiki: DelmPaint](https://temlib.org/AtariForumWiki/index.php/DelmPaint_file_format)
