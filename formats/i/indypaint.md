---
id: indypaint
name: "IndyPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["tru"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "IndyPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["indyPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# IndyPaint

IndyPaint (also spelled Indy-Paint) is a paint program for Atari Falcon computers. It has a native .TRU raster graphics format.

## How to recognise it

TRU files begin with ASCII "`Indy`".

Names other tools give it: `IndyPaint bitmap`, `deark: indypaint`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| deark | decodes the picture |
| wuimg | decodes the picture |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: IndyPaint file format](https://temlib.org/AtariForumWiki/index.php/IndyPaint_file_format)

## Samples

- [funcmain.zip](http://no-fragments.atari.org/no_fragments_04/archive/demos/therapy/funcmain.zip) → JULIA.TRU
- [dexvert samples: indyPaint](https://sembiance.com/fileFormatSamples/image/indyPaint/)

## Original software

- [IndyPaint](http://cd.textfiles.com/crawlycrypt2/falcon/graphics/indy/), Atari Falcon; writes the format

## Related formats

None recorded yet.

## Technical specification

From the AtariForumWiki: big-endian. `Indy`, the width, the height (2 bytes each), and 248 zero bytes. Each pixel has 2 bytes: 5 bits for red, 6 for green and 5 for blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IndyPaint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IndyPaint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 370
- [dexvert: `src/format/image/indyPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/indyPaint.js)
- [recoil: `recoil.fu` line 14815](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14815)
- [AtariForumWiki: IndyPaint](https://temlib.org/AtariForumWiki/index.php/IndyPaint_file_format)
