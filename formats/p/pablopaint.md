---
id: pablopaint
name: "PabloPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["pa3", "ppp"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Groupe CDND"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PabloPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pabloPaint"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# PabloPaint

The packed picture of PabloPaint, a paint program for the Atari ST. The file header names "Groupe CDND".

## How to recognise it

PA3/PPP files begin with ASCII "`PABLO PACKED PICTURE`".

```
.PPP (st low resolution, app version 1.1)
.PA3 (st high resolution, app version 2.5)

43 bytes    file id ["PABLO PACKED PICTURE: Groupe CDND " 0x0D 0x0A] 
?           image data size in bytes stored in plain in ascii text + cr/lf
1 byte      resolution flag [0 = low, 2 = high]
1 byte      compression type [0 = uncompressed, 29 = compressed]
1 word      image data size in bytes (same value as above)
16 words    palette
?           image data

Uncompressed images are simply screen dumps as one might expect.
```

Names other tools give it: `PabloPaint packed bitmap`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `.PPP`, program version 1.1 | ST low resolution | [Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/Pablo_Paint_file_format) |
| `.PA3`, program version 2.5 | ST high resolution | same |

Either kind can be stored plain or compressed.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | reads uncompressed files of 32,079 bytes; the compressed kind is marked as still to do; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

### More links

- [Pablo Paint file format on the Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/Pablo_Paint_file_format)

## Samples

- <https://web.archive.org/web/20191231092728/http://whatis.rest7.com/how-to-open-pa3-file> (archived copy)
- [dexvert samples: pabloPaint](https://sembiance.com/fileFormatSamples/image/pabloPaint/)

## Original software

- [Floppyshop Art 5111](https://downloads.atari-home.de/Public_Domain/Serie_Floppyshop/Floppyshop%20Art%205111%20%2819xx%29%28Floppyshop%29.st): disk image with PABLo Paint, as [AtariUpToDate](https://atariuptodate.de/en/642/pablo-paint) says, which has version 2.5, shareware, by Claude Boulanger

This version can't save until it is registered. It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

A text header, then one byte for the resolution, one for compression (0 plain, 29 compressed), the data size as a 16-bit word, 16 palette words and the image. Words are big-endian. Plain images are an ordinary 32,000-byte ST screen dump.

## Open questions and notes

- The Atari Forum Wiki says nobody has described the compression, and points to 68000 code that unpacks it at `gfa.atari-users.net/gfx/`. That code was not examined.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PabloPaint), CC0
- [dexvert: `src/format/image/pabloPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pabloPaint.js)
- [recoil: `recoil.fu` line 13066](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13066)
- [Atari Forum Wiki: Pablo Paint file format](https://temlib.org/AtariForumWiki/index.php/Pablo_Paint_file_format)
