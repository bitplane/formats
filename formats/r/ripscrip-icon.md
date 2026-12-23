---
id: ripscrip-icon
name: "RIPscrip Icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn", "msk", "hot", "bmm", "bmh"]
mime_types: []
platforms: []
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "RIPscrip Icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ripIcon"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# RIPscrip Icon

RIPscrip Icon (also known as RIPterm Image, RIP Icon, etc.) is a family of raster graphics formats associated with the RIPterm BBS software. It usually refers to the ICN format in particular. It is mainly used for icons, such as graphics for buttons, but can be used for other purposes.

RIPterm 1.x uses .ICN format, and also .MSK ("mask") and .HOT ("hot icon") formats.

RIPterm 2.x uses standard [Windows BMP](../b/bmp.md) format, and also .BMM ("mask") and .BMH ("hot icon") formats.

[RIPscrip](../r/ripscrip.md) (also spelled RIPscript) is a format for defining user interfaces.

## How to recognise it

Names other tools give it: `deark: ripicon`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| deark | decodes the picture: marked experimental; 16-colour pictures only |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (read-only)
- [RIPterm 1.54](http://cd.textfiles.com/cavebbsfiles/NET/RIPTM154.EXE) ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP) format)
- [RIPterm 2.20](http://cd.textfiles.com/cavebbsfiles/NET/RT22001.EXE) ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP) format)

## Documentation

- [ripsc154.zip](http://cd.textfiles.com/darkdomain/programs/code/ripsc154.zip) → RIPSCRIP.DOC → "RIPscrip ICON FILE FORMAT SPECIFICATION"

### More links

- [RIPterm 2.20](http://cd.textfiles.com/cavebbsfiles/NET/RT22001.EXE) → SHARWAR.EXE → RIPTERM.DOC
- [RIPscript](http://www.bbsdocumentary.com/library/PROGRAMS/GRAPHICS/RIPSCRIPT/), from the BBS Documentary Library

## Samples

- [RIPterm 1.54](http://cd.textfiles.com/cavebbsfiles/NET/RIPTM154.EXE) (ICONS directory)
  - [Same as above, with links to individual files](http://ftpmirror.your.org/pub/misc/dos/cavebbs/The%20Cave%20BBS%20File%20Section/MISC/NEWRIP.ZIP-contents/ICONS/)
- [BBS Archives: RIP Art](http://archives.thebbs.org/ra108a.htm)
- <http://cd.textfiles.com/expandin/RIPART/>
- [dexvert samples: ripIcon](https://sembiance.com/fileFormatSamples/image/ripIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

#### ICN

ICN files have a four-byte header indicating the width and height, followed by uncompressed pixel data. Images use a 16-color predefined palette. 256-color images are also said to be possible, though it's not clear how they could be identified.

According to the RIPSCRIP.DOC file, ICN "is identical in design to the [Borland BGI graphics putimage() and getimage() buffer format](../b/bgi-image.md)."

#### MSK, HOT

Format unknown. Possibly the same as ICN.

#### BMM, BMH

BMM and BMH files presumably use [BMP](../b/bmp.md) format, but interpreted in a special way.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RIPscrip_Icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RIPscrip_Icon), CC0
- [dexvert: `src/format/image/ripIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ripIcon.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 383
