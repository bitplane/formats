---
id: falcon-true-color
name: "Falcon True Color"
also_known_as: []
kinds: ["raster"]
extensions: ["ftc"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Falcon True Color"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ftc"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Falcon True Color

Falcon True Color (FTC) is a raster image format associated with Atari Falcon computers.

It is apparently a [raw bitmap](../r/raw-bitmap.md) format with 16 bits/pixel in RGB 5-6-5 format. (On most platforms, this would be called high color, not true color.) Images are 384×240 pixels. 

See also [XGA (Falcon)](../x/xga-falcon.md).

## How to recognise it

Files are exactly 184320 bytes in size.

Names other tools give it: `deark: ftc`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: one size, 384 by 240 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities): `rgbff 384 240 p2 R5 G6 B5 r11 g5 b0`
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/suzybatari1/falcon/photosho/>
- <http://cd.textfiles.com/atarilibrary/atari_cd06/TRYB4BUY/P_SHO_FA/>
- <http://cd.textfiles.com/atarilibrary/atari_cd07/FFS/PHOTO_CD/IMAGES/>
- <http://whatis.rest7.com/how-to-open-ftc-file>
- [dexvert samples: ftc](https://sembiance.com/fileFormatSamples/image/ftc/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Falcon_True_Color), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 256
- [dexvert: `src/format/image/ftc.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ftc.js)
- [recoil: `recoil.fu` line 14790](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14790)
