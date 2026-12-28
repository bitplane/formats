---
id: synu
name: "Synu"
also_known_as: []
kinds: ["raster"]
extensions: ["synu", "syn"]
mime_types: []
platforms: []
developers: ["San Diego Supercomputer Center"]
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: about 1991"
registry_ids:
  just_solve: "Synu"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["synu"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Synu

Synu format (or Synu object file, or Synthetic Universe Image) is a file format associated with the Synthetic Universe (SYNU) software developed by the San Diego Supercomputer Center (SDSC). It can contain bitmap images, among other things.

## How to recognise it

Names other tools give it: `Synu bitmap`, `Synthetic Universe :synu:`.

TrID's two sample files start with `image` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| imconv (SDSC) | decodes the picture: "synu: Synu image file" is on its list of formats |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [SDSC Image Tools](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/)

## Documentation

- [imtools_v3.0.tar.gz](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/source/imtools_v3.0.tar.gz)
  - libim/imsynu.c - Has a comment with an overview of the format, and some details about the bitmap format.
  - man/libim/imsynu.3l

## Samples

- [dexvert samples: synu](https://sembiance.com/fileFormatSamples/image/synu/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Synu), CC0
- [SDSC Image Tools 2.0, release notes](https://mirrors.nic.funet.fi/pub/graphics/packages/imtools/sun4/release2.0.doc)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 435
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
