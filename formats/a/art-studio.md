---
id: art-studio
name: "Art Studio"
also_known_as: []
kinds: ["raster"]
extensions: ["art", "aas"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Art Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artStudio"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Art Studio

Art Studio is a raster image format associated with the Art Studio drawing program for Commodore 64 computers. 

This is an uncompressed format. On platforms that use filename extensions, uncompressed files use extension .art or .aas.

## How to recognise it

Uncompressed files begin with `00 20`. Size is usually 9002, 9003 or 9009 bytes.

Names other tools give it: `C64 Hires bitmap`, `Art Studio :ocp:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: C64 hi-res files of 9,002 to 9,009 bytes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

None found yet.

## Samples

- [dexvert samples: artStudio](https://sembiance.com/fileFormatSamples/image/artStudio/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/OCP_Art_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Art_Studio), CC0
- [dexvert: `src/format/image/artStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artStudio.js)
- [recoil: `recoil.fu` line 10710](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10710)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 33
