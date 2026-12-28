---
id: zyxel
name: "Zyxel"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["fax"]
mime_types: []
platforms: []
developers: ["ZyXEL"]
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
needs: ["date"]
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
Zfax is the fax program for ZyXEL modems under DOS. That it writes exactly this file is likely, but not proven:

- [Zfax 2.23](https://archive.org/details/ZFAX223_ZIP): March 1993
- [Zfax 3.26](https://archive.org/details/zyxel-zfax-v3.26): files up to November 1995
- [Zfax 4.02](https://archive.org/details/zfax-402): files up to September 1995
- [ReFax 1.00](https://archive.org/details/REFAX10_ZIP): March 1993, by somebody else, receives faxes with a ZyXEL modem

None of them was opened for this page.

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
