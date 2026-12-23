---
id: pcr-image
name: "PCR image"
also_known_as: []
kinds: ["text or character art"]
extensions: ["pcr"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1987"
date_basis: "sourced"
registry_ids:
  just_solve: "PCR image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pcrImage"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# PCR image

PCR image refers to a raster graphics format associated with the [OPTIKS](https://fileformats.archiveteam.org/wiki/OPTIKS) graphics software for DOS, and its predecessor, PC Rockland Graphics Base (PCRGB). The software was developed by Keith P. Graham. The format is sometimes called PC Rockland ultra-squished data format.

## How to recognise it

PCR image files apparently start with bytes `'K' 'P' 'G' ?? ?? 0x10`.

Compare to [PCR font](https://fileformats.archiveteam.org/wiki/PCR_font).

Names other tools give it: `PCR Image`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PCRGB and OPTIKS](https://fileformats.archiveteam.org/wiki/OPTIKS)

## Documentation

None found yet.

## Samples

- [optik206.zip](http://cd.textfiles.com/rbbsv3n1/pac4/optik206.zip) → FONTDEMO.PCR
- [dexvert samples: pcrImage](https://sembiance.com/fileFormatSamples/image/pcrImage/)
- "only 1 real pcr image" known to dexvert's author; FONTDEMO.PCR in optik206.zip

## Original software

- PCRGB and OPTIKS 2.06; DOS; shareware
- Where: OPTIKS 2.06, optik206.zip at textfiles.com
- Best starting point available: a program that writes it

## Related formats

- [OPTIKS](https://fileformats.archiveteam.org/wiki/OPTIKS)
- [ICE (executable compression)](https://fileformats.archiveteam.org/wiki/ICE_(executable_compression)), for other software by the same author

## Technical specification

Not written yet.

## Open questions and notes

- signature 'KPG' ?? ?? 0x10

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCR_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCR_image), CC0
- [dexvert: `src/format/image/pcrImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcrImage.js)
