---
id: scr-zx-spectrum
name: "SCR (ZX Spectrum)"
also_known_as: []
kinds: ["raster"]
extensions: ["scr", "hrg"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "1982"
date_basis: "sourced"
registry_ids:
  just_solve: "SCR (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["timexHiColor", "timexHiRes", "timexHiResGigascreen", "zxMonochrome", "zxSCR", "zxULAPlus"]
opened_by: "library"
status: draft
needs: ["versions"]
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

Names other tools give it: `Z80 Screen dump :zxscr:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |
| ImageMagick | reads |
| RECOIL | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "SCR")
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [SCRplus](http://sourceforge.net/projects/scrplus/)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

- [SCR screen format (archived)](https://web.archive.org/web/20180424204026/<http://www.zx-modules.de/fileformats/scrformat.html)>

- Specification: <https://web.archive.org/web/20180424204026/http://www.zx-modules.de/fileformats/scrformat.html>

### More links

- <http://www.worldofspectrum.org/faq/reference/formats.htm>
- [Speccy Emulator File Formats](https://web.archive.org/web/20120330020033/<http://www.nvg.ntnu.no/sinclair/faq/fileform.html#SCR)> (from archive.org)
- [ZX Spectrum computers from the 1980s to be made again in Beeston](http://www.nottinghampost.com/Retro-consoles-1980s-Beeston/story-25853247-detail/story.html)
- [ZX Spectrum graphic modes (WikiPedia)](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes)

## Samples

- ZXscrconv-0.2.tar.gz ([FTP](ftp://ftp.worldofspectrum.org/pub/sinclair/tools/unix/ZXscrconv-0.2.tar.gz) [HTTP](http://www.worldofspectrum.org/pub/sinclair/tools/unix/ZXscrconv-0.2.tar.gz)) → scrs/*.scr
- [EXAMPLES.TAP](http://cd.textfiles.com/230/EMULATOR/SINCLAIR/DOSTOOLS/BMP2SPEC/EXAMPLES.TAP)
- [zxart.ee](https://zxart.ee/eng/graphics/database/pictureType:standard/)
- [World Of Spectrum Screens](https://worldofspectrum.net/pub/sinclair/screens/load/)
- [dexvert samples: timexHiColor](https://sembiance.com/fileFormatSamples/image/timexHiColor/)
- [dexvert samples: timexHiRes](https://sembiance.com/fileFormatSamples/image/timexHiRes/)
- [dexvert samples: timexHiResGigascreen](https://sembiance.com/fileFormatSamples/image/timexHiResGigascreen/)
- [dexvert samples: zxMonochrome](https://sembiance.com/fileFormatSamples/image/zxMonochrome/)
- [dexvert samples: zxSCR](https://sembiance.com/fileFormatSamples/image/zxSCR/)
- [dexvert samples: zxULAPlus](https://sembiance.com/fileFormatSamples/image/zxULAPlus/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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
