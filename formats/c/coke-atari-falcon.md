---
id: coke-atari-falcon
name: "COKE (Atari Falcon)"
also_known_as: []
kinds: ["raster"]
extensions: ["tg1"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "COKE (Atari Falcon)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tg1"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# COKE (Atari Falcon)

COKE format is a simple uncompressed raster image format associated with Atari Falcon computers.

## How to recognise it

Files begin with ASCII "`COKE format.`".

Names other tools give it: `COKE format bitmap`, `deark: coke`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header COKE format., 16-bit true colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [COKE file format](https://temlib.org/AtariForumWiki/index.php/COKE_file_format), from the Atari Forum Wiki

## Samples

- <http://cd.textfiles.com/atarilibrary/atari_cd07/DEMOS/XPERIENC/> → *.TG1
- [dexvert samples: tg1](https://sembiance.com/fileFormatSamples/image/tg1/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/COKE_(Atari_Falcon)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 162
- [dexvert: `src/format/image/tg1.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tg1.js)
- [recoil: `recoil.fu` line 14822](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14822)
