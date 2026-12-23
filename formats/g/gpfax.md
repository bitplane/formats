---
id: gpfax
name: "GPFax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GPFax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gpFax"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# GPFax

GPFax is fax software for Amiga, developed by GPSoftware.

One of its formats is a fax image format based on [IFF](https://fileformats.archiveteam.org/wiki/IFF), with form type `FAX3`. It's not certain that this format is native to GPFax, but no other use has been found.

## How to recognise it

Files start with ASCII "`FORM`", have "`FAX3`" at offset 8, and possibly always have "`FXHD`" at offset 12

Names other tools give it: `GPFax FAX format`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: one- and two-dimensional coding; other packings refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GPFax v2.3](https://archive.org/details/GPFax_v2.3_1992_GP_Software)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

None found yet.

## Samples

- <https://archive.org/details/GPFax_v2.3_1992_GP_Software> → GPFax_v2.3_1992_GP_Software.adf → FAX_IN/Weather2
- [dexvert samples: gpFax](https://sembiance.com/fileFormatSamples/image/gpFax/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GPFax), CC0
- [wuimg: `src/lib/fax.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c)
