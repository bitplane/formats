---
id: multiartist
name: "MultiArtist"
also_known_as: []
kinds: ["raster"]
extensions: ["mg1", "mg2", "mg4", "mg8"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MultiArtist"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["multiArtist"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# MultiArtist

Pictures from multiArtist, a program for Windows for drawing ZX Spectrum screens. Two screens are shown in turn, so that the eye sees more colours. The colours can also change more often from row to row than usual.

## How to recognise it

Begins with `MGH` and the byte 1. The next byte is the height of a colour cell. The size depends on the kind:

| Extension | Height of a colour cell | Size in bytes |
|---|---|---|
| `.mg1` | 1 | 19,456 |
| `.mg2` | 2 | 18,688 |
| `.mg4` | 4 | 15,616 |
| `.mg8` | 8 | 14,080 |

Names other tools give it: `MultiArtist bitmap`, `multiArtist`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all four kinds |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser: reads all four kinds |
| [zx-image](https://github.com/moroz1999/zx-image) | turns all four kinds into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the header and the four kinds
- [zx-image: multiartist.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/multiartist.md): the same; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

- [multiArtist website](https://web.archive.org/web/20170323210248/http://multiartist.untergrund.net/) (archived copy; the site did not answer), in Russian

## Samples

- [dexvert samples: multiArtist](https://sembiance.com/fileFormatSamples/image/multiArtist/)

## Original software

The archived website above has a download page. Whether the program itself was saved was not checked.

## Related formats

None recorded yet.

## Technical specification

RECOIL, SpectraLab and zx-image agree on this. The header has 256 bytes:

| Offset | Size | Content |
| --- | --- | --- |
| 0 | 3 | `MGH` |
| 3 | 1 | version, 1 |
| 4 | 1 | height of a colour cell: 1, 2, 4 or 8 rows |
| 5 | 1 | border colour of the first screen, 0–7 |
| 6 | 1 | border colour of the second screen |
| 7 | 249 | not used |

The pixels of the first screen are at 256 and those of the second at 6,400, 6,144 bytes each. Their rows are in the mixed order of a [normal screen](../s/scr-zx-spectrum.md). The colours start at 12,544, in plain order from top to bottom.

**`.mg2`, `.mg4`, `.mg8`:** all colours of the first screen, then all of the second. There are 32 bytes for each row of cells, so 3,072, 1,536 or 768 bytes for each screen.

**`.mg1`:** only the 16 columns in the middle (8 to 23) have new colours on every row. The eight columns on each side have one colour byte for 8 × 8 pixels.

| Offset | Size | Content |
| --- | --- | --- |
| 12,544 | 3,072 | middle of the first screen: 192 rows of 16 bytes |
| 15,616 | 3,072 | middle of the second screen |
| 18,688 | 384 | sides of the first screen: 24 rows of 8 bytes for the left and 8 for the right |
| 19,072 | 384 | sides of the second screen |

## Open questions and notes

- The ArchiveTeam wiki also gives 18,688 bytes as a size for `.mg4`. RECOIL accepts only 15,616. 18,688 is the size of an `.mg2` file.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MultiArtist), CC0
- [recoil: `recoil.fu` line 6760](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6760)
- <https://web.archive.org/web/20170323210248/http://multiartist.untergrund.net/>
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: multiartist.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/multiartist.md)
