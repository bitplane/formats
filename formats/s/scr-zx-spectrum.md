---
id: scr-zx-spectrum
name: "SCR (ZX Spectrum)"
also_known_as: []
kinds: ["raster"]
extensions: ["scr", "hrg"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Sinclair Research"]
first_released: "1982"
date_basis: "sourced"
registry_ids:
  just_solve: "SCR (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["timexHiColor", "timexHiRes", "timexHiResGigascreen", "zxMonochrome", "zxSCR", "zxULAPlus"]
opened_by: "library"
status: researched
needs: []
---

# SCR (ZX Spectrum)

SCR (also called ZX-Spectrum SCREEN$) is a raster image file format used on ZX Spectrum computers, especially for screen shots. It is really just a dump of the computer's video memory.

| Type | Extension | Resolution | File Size | Other |
|---|---|---|---|---|
| SCR | .scr | 256x192 | 6912 | 16 colors |
| Monochrome | .scr | 256x192 | 6144 |  |
| ULA+ | .scr | 256x192 | 6976 |  |
| Timex 2048 Hi-Color | .scr | 256x192 | 12288 |  |
| Timex 2048 Hi-Res | .scr | 512x384 | 12289 |  |
| Timex 2048 Hi-Res Gigascreen | .hrg | 512x384 | 24578 |  |

## How to recognise it

No signature. Programs go by the length of the file, as in the table above.

## Versions and variants

The table above lists the main kinds. Tools know a few more sizes:

| Size | What it is | Source |
|---|---|---|
| 7,040 | a normal screen after the 128-byte header of the +3 disk system | SpecNext wiki |
| 6,913 | a normal screen with one more byte, the colour of the border | RECOIL, which doesn't use the byte |
| 4,096 and 2,048 | two thirds or one third of the screen without colours | SpectraLab, SevenuP |
| 4,608 and 2,304 | two thirds or one third with colours | SevenuP |

There is also a hardware change called "Flash color". Its pictures are normal files of 6,912 bytes, but where the flash bit is set, the pixels that are 1 show a mix of the block's two colours and the others are black (zx-image). RECOIL also reads `.scr` files from other computers, such as the Amstrad CPC, which are different formats.

## What opens it

| Program | What it does |
|---|---|
| [pillow-zx-spectrum](https://pypi.org/project/pillow-zx-spectrum/) (Pillow plugin) | reads |
| ImageMagick | reads |
| RECOIL | reads the kinds in the table above; no writing |
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | viewer and editor in the browser |
| [SevenuP](https://github.com/pvmm/SevenuP) | reads and writes; see [its own format](../z/zx-spectrum-sevenup.md) |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF; also the "Flash color" kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [SCRplus](http://sourceforge.net/projects/scrplus/)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)

## Documentation

- [SCR screen format (archived)](https://web.archive.org/web/20180424204026/http://www.zx-modules.de/fileformats/scrformat.html)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the order of the rows, the colours, and the shorter kinds
- [zx-image: standard.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/standard.md): the normal kind; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)
- [SpecNext wiki: file formats](https://wiki.specnext.dev/File_Formats): the kind with a disk header
- [BASin's manual: SCR format](https://documentation.help/BASin/format_scr.html): the normal kind

### More links

- <http://www.worldofspectrum.org/faq/reference/formats.htm>
- [Speccy Emulator File Formats](https://web.archive.org/web/20120330020033/http://www.nvg.ntnu.no/sinclair/faq/fileform.html#SCR) (from archive.org)
- [ZX Spectrum computers from the 1980s to be made again in Beeston](https://web.archive.org/web/20150226211106/http://www.nottinghampost.com/Retro-consoles-1980s-Beeston/story-25853247-detail/story.html) (archived copy)
- [ZX Spectrum graphic modes (WikiPedia)](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes)
- [zx-image: flash.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/flash.md): the "Flash color" kind; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

- ZXscrconv-0.2.tar.gz ([FTP](ftp://ftp.worldofspectrum.org/pub/sinclair/tools/unix/ZXscrconv-0.2.tar.gz) [HTTP](https://web.archive.org/web/20150908020837/http://www.worldofspectrum.org/pub/sinclair/tools/unix/ZXscrconv-0.2.tar.gz) (archived copy)) → scrs/*.scr
- [EXAMPLES.TAP](http://cd.textfiles.com/230/EMULATOR/SINCLAIR/DOSTOOLS/BMP2SPEC/EXAMPLES.TAP)
- [zxart.ee](https://web.archive.org/web/20140122004042/http://zxart.ee/eng/graphics/database/pictureType:standard) (archived copy)
- [World Of Spectrum Screens](https://web.archive.org/web/20230402030915/https://worldofspectrum.net/pub/sinclair/screens/load/) (archived copy)
- [dexvert samples: timexHiColor](https://sembiance.com/fileFormatSamples/image/timexHiColor/)
- [dexvert samples: timexHiRes](https://sembiance.com/fileFormatSamples/image/timexHiRes/)
- [dexvert samples: timexHiResGigascreen](https://sembiance.com/fileFormatSamples/image/timexHiResGigascreen/)
- [dexvert samples: zxMonochrome](https://sembiance.com/fileFormatSamples/image/zxMonochrome/)
- [dexvert samples: zxSCR](https://sembiance.com/fileFormatSamples/image/zxSCR/)
- [dexvert samples: zxULAPlus](https://sembiance.com/fileFormatSamples/image/zxULAPlus/)

## Original software

None recorded yet.

## Related formats

- [SAM Coupé modes 1 to 3](../s/sam-coupe-screen-mode-1-3.md): mode 1 has the same screen layout

## Technical specification

The first 6,144 bytes are the picture, one bit per pixel. The rows are not in order: the screen has three parts, and in each part the first row of every line of letters comes first, then the second, and so on. Counted from 0, row y begins at (y ÷ 64) × 2,048 + (y mod 8) × 256 + (y ÷ 8 mod 8) × 32, with whole divisions. The leftmost pixel is in the highest bit.

The last 768 bytes give each 8x8 block two colours, a brightness and a flash setting. Bits 0 to 2 are the colour of the pixels that are 1, bits 3 to 5 that of the others, bit 6 makes both bright, and bit 7 lets them flash. In a colour, 1 is blue, 2 red and 4 green.

ULA+ files have 64 more bytes, the colours, with 3 bits for green, 3 for red and 2 for blue from the top down. Bits 6 and 7 of a block then choose one of four sets of 16: 8 for the pixels that are 1 and then 8 for the others. In Hi-Color files the second 6,144 bytes give two colours to every 8 pixels of a row, in the same order of rows. In Hi-Res files the columns of 8 pixels come from the first and the second 6,144 bytes in turn, and bits 3 to 5 of the last byte are the colour of the pixels that are 1; the others have the opposite colour. The picture has 512 × 192 pixels, and each row is shown twice.

What the ArchiveTeam wiki says:

### Editors' notes

TODO: There are a number of variants of this format, some of which are mentioned [here](http://cd.textfiles.com/amigaacs/amigaacs02/Utilities/Shareware/Workbench/DataTypes/ZX_DataType/ZX_DataType.readme).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SCR_(ZX_Spectrum)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SCR_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [dexvert: `src/format/image/zxSCR.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/zxSCR.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 501
- [dexvert: `src/format/image/timexHiColor.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/timexHiColor.js)
- [RECOIL's `recoil.fu`, line 20933](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20933)
- <https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes>
- [zx-image: flash.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/flash.md)
- [SCR screen format (archived)](https://web.archive.org/web/20180424204026/http://www.zx-modules.de/fileformats/scrformat.html)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
- [zx-image: standard.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/standard.md)
- [SpecNext wiki: file formats](https://wiki.specnext.dev/File_Formats)
- [BASin's manual: SCR format](https://documentation.help/BASin/format_scr.html)
- [Speccy Emulator File Formats](https://web.archive.org/web/20120330020033/http://www.nvg.ntnu.no/sinclair/faq/fileform.html#SCR)
- [ZX Spectrum computers from the 1980s to be made again in Beeston](https://web.archive.org/web/20150226211106/http://www.nottinghampost.com/Retro-consoles-1980s-Beeston/story-25853247-detail/story.html)
