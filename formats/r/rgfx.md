---
id: rgfx
name: "RGFX"
also_known_as: []
kinds: ["raster"]
extensions: ["rgfx", "rgx"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "RGFX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rgfx"]
opened_by: "nothing found"
status: draft
needs: ["versions", "reverse engineering"]
---

# RGFX

RGFX is a raster image file format for the Amiga.

RGFX files may use the [XPK](https://fileformats.archiveteam.org/wiki/XPK) compression system.

## How to recognise it

Files begin with `'F' 'O' 'R' 'M' ?? ?? ?? ?? 'R' 'G' 'F' 'X'`.

Names other tools give it: `IFF Retargetable Graphics bitmap`, `deark: rgfx (IFF-RGFX)`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| RGFX datatypes (AmigaOS) | original program |
| rgfx.datatype (AmigaOS, OS4 port) | another old program: needs an Amiga system; image data can use any xpkmaster.library compressor |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/) (very limited support)

## Documentation

- <http://aminet.net/package/dev/misc/IFF-RGFX>
- <http://aminet.net/package/util/dtype/rgfx_dt_os4>
- <http://aminet.net/package/util/dtype/RGFX-DT>
- <http://aminet.net/package/util/dtype/RGFX-DT35>
- [file format specs and header file](https://discmaster.textfiles.com/browse/4784/Amiga%20Plus%20CD%20-%202004%20-%20No.%2011.iso/AmiSoft/Dev/misc/iff-rgfx.lha/IFF-RGFX)

- Notes: IFF-RGFX on Aminet; format description and C header in the author's Aminet archive, version 4.1

## Samples

- [dexvert samples: rgfx](https://sembiance.com/fileFormatSamples/image/rgfx/)

## Original software

- DT2RGFX, in the RGFX datatype package; Amiga; full program
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it
- Remark: converts any picture the Amiga can open

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the maker's IFF-RGFX description is on Aminet
- Other work: PNGCrushCS open issue #826 (IFF RGFX (Retargetable Graphic))

## Sources

- Date: <https://morphos.aminet.net/dev/misc/IFF-RGFX.readme>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RGFX), CC0
- <http://aminet.net/package/util/dtype/RGFX-DT>
- <https://morphos.aminet.net/util/dtype/rgfx_dt_os4.readme>
- <http://aminet.net/package/dev/misc/IFF-RGFX>
- <https://morphos.aminet.net/dev/misc/IFF-RGFX.readme> data/p3/obtain/hits.json
- <https://amithlon.aminet.net/package/util/dtype/rgfx_dt_os4>
