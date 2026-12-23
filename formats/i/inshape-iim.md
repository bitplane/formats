---
id: inshape-iim
name: "InShape IIM"
also_known_as: []
kinds: ["raster"]
extensions: ["iim"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "InShape IIM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iim"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# InShape IIM

InShape IIM is a raster graphics format associated with the InShape 3D modeling software for Atari TT and Falcon computers.

## How to recognise it

IIM files apparently begin with the ASCII signature "`IS_IMAGE`".

Names other tools give it: `InShape IIM bitmap`, `deark: iim`, `Inshape :iim:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header IS_IMAGE; one-colour, grey and colour kinds |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Rest7 Online image converter](http://imageconverter.rest7.com/)
- [deark](https://entropymine.com/deark/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/crawlycrypt2/crm_demo/inshape/is_d100a/> → *.iim
- [dexvert samples: iim](https://sembiance.com/fileFormatSamples/image/iim/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/InShape_IIM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/InShape_IIM), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 377
- [dexvert: `src/format/image/iim.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/iim.js)
- [recoil: `recoil.fu` line 14613](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14613)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 212
