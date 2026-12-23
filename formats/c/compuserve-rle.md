---
id: compuserve-rle
name: "CompuServe RLE"
also_known_as: []
kinds: ["raster"]
extensions: ["rle"]
mime_types: []
platforms: ["CompuServe; many 8-bit machines"]
developers: ["CompuServe"]
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "CompuServe RLE"
  pronom: ["fmt/1538"]
  wikidata: ["Q28205858", "Q105859195"]
  loc: []
  dexvert: ["compuServeRLE"]
opened_by: "library"
status: researched
needs: []
---

# CompuServe RLE

CompuServe RLE is a bi-level image format that was used by the [CompuServe](https://fileformats.archiveteam.org/wiki/CompuServe) on-line service. In some ways, it is the predecessor of [GIF](../g/gif.md).

The image dimensions are 256×192 or (rarely?) 128×96. Images are [RLE-compressed](https://fileformats.archiveteam.org/wiki/Run-length_encoding).

Files consist entirely of [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) characters, though some are [control characters](https://fileformats.archiveteam.org/wiki/C0_controls).

See also [Color RLE](../c/color-rle.md).

## How to recognise it

Files begin with bytes `0x1b 'G' 'H'` (256×192) or `0x1b 'G' 'M'` (128×96).

Usually, `0x1b 'G' 'N'` appears at or near the end of the file.

Names other tools give it: `CompuServe RLE bitmap`, `deark: cserve_rle`, `Color RLE bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| High resolution | <=1986 | 256 × 192 pixels, starts `1B 47 48` | [fmt/1538](https://pronom.nationalarchives.gov.uk/fmt/1538), [TrID definitions](https://mark0.net/soft-trid-e.html) |
| Medium resolution | not found | 128 × 96 pixels, starts `1B 47 4D` | as above |

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm cistopbm | decodes the picture |
| wuimg | decodes the picture |
| cistopbm | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [CompuShow 2000! v2.04a](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/2SHOW204.ZIP) (DOS software)

## Documentation

- [PRONOM: fmt/1538](https://pronom.nationalarchives.gov.uk/fmt/1538)

### More links

- [CompuServe standard for RLE file format](http://staticweb.rasip.fer.hr/research/compress/algorithms_run-length_coding.htm#examples) ([archived](https://web.archive.org/web/20140721001738/http://staticweb.rasip.fer.hr/research/compress/algorithms_run-length_coding.htm#examples))
- [Rediscovering Compuserve RLE Graphics](https://www.brutman.com/RLE/RLE_Graphics.html)

## Samples

- [Assorted RLE Files.zip](http://www.classiccmp.org/cpmarchives/trs80/Software/Model%204/A/Assorted%20RLE%20Files%20(19xx)(Author%20Unknown)%5bRLE%5d.zip)
- <ftp://8bitfiles.net/archives/compuserve-file-archive/22%20Graphics%20&%20Utilities/> → *.RLE
- [dexvert samples: compuServeRLE](https://sembiance.com/fileFormatSamples/image/compuServeRLE/)

## Original software

None recorded yet.

## Related formats

- [GIF](../g/gif.md): the format CompuServe made next
- [Color RLE](../c/color-rle.md): a kind with colours

## Technical specification

From RECOIL's source. After the three bytes of the signature the picture is a row of runs, black first, then white and black in turn. Each byte is the length of a run plus 32, so that it is a character that can be sent as text. A run may be 0 pixels long, to keep the same colour for more than 95 pixels. The last pixel is often missing.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CompuServe_RLE>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CompuServe_RLE), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 175
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/compuServeRLE.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/compuServeRLE.js)
