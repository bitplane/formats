---
id: zyxel
name: "Zyxel"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["fax"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Zyxel"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zyxelFAX"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Zyxel

A fax page. The name comes from the text at the start of the file.

## How to recognise it

The text `ZyXEL`, followed by `00 02 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from wuimg.

## Samples

- [dexvert samples: zyxelFAX](https://sembiance.com/fileFormatSamples/image/zyxelFAX/)

## Original software

None found.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the packing

## Technical specification

The header has 16 bytes, with the width at 10. If the number at 8 is not zero, 32 more bytes follow; what they mean is not known. The page is packed as fax Group 3 in one direction, with the lowest bit first. From [wuimg: `src/lib/fax.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c#L369).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Zyxel), CC0
- [wuimg: `src/lib/fax.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c)
