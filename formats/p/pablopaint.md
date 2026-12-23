---
id: pablopaint
name: "PabloPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["pa3", "ppp"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PabloPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pabloPaint"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# PabloPaint

PabloPaint is a paint program for Atari. Images are raster.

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

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: uncompressed screen behind a text header; its author marks the compressed kind as still to do |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [Pablo Paint file format on the Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/Pablo_Paint_file_format)

## Samples

- <http://whatis.rest7.com/how-to-open-pa3-file>
- [dexvert samples: pabloPaint](https://sembiance.com/fileFormatSamples/image/pabloPaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PabloPaint), CC0
- [dexvert: `src/format/image/pabloPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pabloPaint.js)
- [recoil: `recoil.fu` line 13066](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13066)
