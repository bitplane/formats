---
id: stl-zx-spectrum
name: "STL (ZX Spectrum)"
also_known_as: []
kinds: ["raster"]
extensions: ["stl"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "STL (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxStellar"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# STL (ZX Spectrum)

STL (ZX Spectrum) is a graphics format for the ZX Spectrum. STL stands for Stellar.

## How to recognise it

`.stl` files are exactly 3072 bytes long

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the layout and how the blocks are made
- [zx-image: stellar.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/stellar.md): the layout and the demos it comes from; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [recoil: `recoil.fu`, line 6817](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6817): the decoder

## Samples

- [zxart.ee](https://web.archive.org/web/20251001020334/https://zxart.ee/eng/graphics/database/pictureType:stellar/sortParameter:date/sortOrder:desc/resultsType:zxitem/) (archived copy)
- [dexvert samples: zxStellar](https://sembiance.com/fileFormatSamples/image/zxStellar/)

## Original software

Not found. The name was looked for in the titles of archive.org, together with "Spectrum". The demos with such pictures are named in zx-image's document above.

## Related formats

- [ZX Spectrum screen](../s/scr-zx-spectrum.md)
- [HLR](../h/hlr.md): also made only of colours, over a pattern of its own
- [Scorpion GMX screen](../s/scorpion-gmx-screen.md): its small kind uses the same trick

## Technical specification

There is no header and there are no pixels. The file has the colour bytes of two pictures that are shown in turn, so that their colours mix. Each picture has 48 rows of 32 bytes, 1,536 in all. A byte covers 8 × 4 pixels.

The two pictures take turns every two bytes: bytes 0 and 1 are for the first two columns of the first picture, bytes 2 and 3 for the same columns of the second, and so on. Rows go from top to bottom.

The byte is the one of a [normal screen](../s/scr-zx-spectrum.md). The left four pixels have the colour of bits 3–5 (paper) and the right four that of bits 0–2 (ink). Bit 6 makes both bright. The whole is a picture of 64 × 48 blocks of 4 × 4 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STL_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 6817](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6817)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: stellar.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/stellar.md)
