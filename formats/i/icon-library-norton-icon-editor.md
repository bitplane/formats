---
id: icon-library-norton-icon-editor
name: "Icon library (Norton Icon Editor)"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["nil"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "1991?"
date_basis: "sourced"
registry_ids:
  just_solve: "Icon library (Norton Icon Editor)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Icon library (Norton Icon Editor)

Norton Icon Editor's .NIL format is a subtype of [Icon library](../i/icon-library.md) format. It stores Windows icons, in an [NE](https://fileformats.archiveteam.org/wiki/New_Executable) container.

Norton Icon Editor is a component of some or all versions of Norton Desktop for Windows.

## How to recognise it

Extension `.nil`. No short signature is known; see the technical specification.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| icoutils wrestool | unpacks the pictures inside: NE container; "unverified" on the wiki; inferred |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Norton Desktop 3.0 for Windows](https://winworldpc.com/product/norton-desktop/30-for-windows), at WinWorld

See also [Icon library](../i/icon-library.md).

## Documentation

None found yet.

## Samples

- [ICON_NIL.ZIP](http://cd.textfiles.com/ccbwindows93/ICONPRGM/ICON_NIL.ZIP)
- [accicon1.zip](http://cd.textfiles.com/ultimatewinv1/icon/accicon1.zip) → ACCICONS.NIL

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

(Unverified information)

NIL files are a lot like the [ICL files](../i/icon-library-impact-software.md) made by Icon Manager. Most header fields are filled with 0-valued bytes.

Apparent differences:
- The "`NE`" header starts at offset 64, instead of 128.
- NIL files never have the "`IM`" signature.

NIL files are labeled as being for Windows (byte at offset 118 is `0x02`). They are not labeled as being DLL files.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Icon_library_(Norton_Icon_Editor)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_library_(Norton_Icon_Editor)), CC0
