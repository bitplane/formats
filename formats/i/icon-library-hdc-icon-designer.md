---
id: icon-library-hdc-icon-designer
name: "Icon library (hDC Icon Designer)"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["il"]
mime_types: []
platforms: ["Windows"]
developers: ["hDC"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Icon library (hDC Icon Designer)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Icon library (hDC Icon Designer)

hDC Icon Designer is an icon editor for Wndows 2.x and 3.x. Its .IL format is a subtype of [Icon library](../i/icon-library.md) format. It stores Windows icons, in an [NE](https://fileformats.archiveteam.org/wiki/New_Executable) container.

## How to recognise it

Extension `.il`. The text `hDC Icon Designer Library` is at offset 80 (ArchiveTeam wiki).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| icoutils wrestool | unpacks the pictures inside: "a valid New Executable file" of ordinary Windows icons; inferred, not stated by the tool |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- hDC Icon Designer: <https://forum.winworldpc.com/discussion/14125/hdc-freebies-from-compuserve> → hdcicon.zip

See also [Icon library](../i/icon-library.md).

## Documentation

None found yet.

## Samples

- [ICOART.ZIP](http://cd.textfiles.com/ccbwindows93/ICONS/ICOART.ZIP)
- [disicons.zip](http://cd.textfiles.com/ccbcurrsh1/window/iconprog/disicons.zip)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

(More research may be needed.)

An IL file is a valid [New Executable](https://fileformats.archiveteam.org/wiki/New_Executable) file, labeled as being for Windows, and a DLL.

There is an apparent signature, ASCII "`MIR`", at offset 125 (immediately preceding the standard "`NE`" header).

As part of the executable DOS stub, a text message appears around offset 78. ASCII "`hDC Icon Designer Library`" appears at offset 80.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_library_(hDC_Icon_Designer)), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Icon library (hDC Icon Designer))
