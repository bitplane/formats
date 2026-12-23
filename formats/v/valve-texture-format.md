---
id: valve-texture-format
name: "Valve Texture Format"
also_known_as: []
kinds: ["texture"]
extensions: ["vtf"]
mime_types: ["image/vnd.valve.source.texture"]
platforms: []
developers: []
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Valve Texture Format"
  pronom: ["fmt/985"]
  wikidata: []
  loc: []
  dexvert: ["vtf"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Valve Texture Format

Valve Texture Format (VTF) is a texture format associated with video games from Valve Corporation. VTF files are often referenced by [VMT](https://fileformats.archiveteam.org/wiki/Valve_Material_Type) files, instead of being used directly.

## How to recognise it

Names other tools give it: `Valve Texture Format`, `Format: Valve Texture`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Valve Texture Format | not given | [fmt/985](https://pronom.nationalarchives.gov.uk/fmt/985) |

## What opens it

| Program | What it does |
|---|---|
| gameextractor | decodes the picture: its source reads indexed, plain, DXT and 16-bit float pixels |
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [VTFLib](http://nemesis.thewavelength.net/index.php?p=40)
- [VTFEdit](http://nemesis.thewavelength.net/index.php?p=41)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [Valve Developer Community: Valve Texture Format](https://developer.valvesoftware.com/wiki/Valve_Texture_Format)

## Samples

- [dexvert samples: vtf](https://sembiance.com/fileFormatSamples/image/vtf/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Half-Life_2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Valve_Texture_Format), CC0
- `sources/p3/ge/VTF_VTF.java` (survey file; public link needed) (github.com/wattostudios/GameExtractor)
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/vtf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vtf.js)
