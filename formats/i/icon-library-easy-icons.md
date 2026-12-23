---
id: icon-library-easy-icons
name: "Icon library (Easy Icons)"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icl"]
mime_types: []
platforms: ["Windows"]
developers: ["Paul Traver"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Icon library (Easy Icons)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Icon library (Easy Icons)

Easy Icons (also written EasyIcons) is icon management software for Windows, developed by Paul Traver.

Its .ICL library format is a subtype of [Icon library](../i/icon-library.md) format. It stores Windows icons, in an [NE](https://fileformats.archiveteam.org/wiki/New_Executable) container.

## How to recognise it

Not recorded yet.

## Versions and variants

The file has the version of the program in it; 3.01 and 3.07 are known (ArchiveTeam wiki).

## What opens it

| Program | What it does |
|---|---|
| icoutils wrestool | unpacks the pictures inside: NE container of Windows icons; inferred |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Software confirmed to write the format covered in this article:
- Easy Icons
  - v3.01: [EASYICON.ZIP](http://cd.textfiles.com/psl/pslv3nv05/WIN/GRAPHICS/EASYICON.ZIP)
  - v3.07: [easyicon.zip](http://cd.textfiles.com/swextrav8/swextrav8-5/win1/easyicon.zip)
  - v3.2.1: [Chip Hitware Vol. 3](https://archive.org/details/chiphitwarevol3) → TOOLS/DESKTOP/EASYICON/...

Other software (for research purposes, etc.):
- Easy Icons v1.5.1: [EASYICON.ZIP](http://cd.textfiles.com/psl/pslv3nv02/WIN/GRAPHICS/EASYICON.ZIP)
- Easy Icons v2.0: [EASYICON.ZIP](http://cd.textfiles.com/psl/pslv3nv03/WIN/GRAPHICS/EASYICON.ZIP)
- Easy Icons 95 v3.1.4: [EASYICON.ZIP](http://cd.textfiles.com/bhawk9706/disk2/DISC2/DESKTOP/ICONS/EASYICON.ZIP)
- Easy Icons 95 v4.0.1b: [EASYIC95.ZIP](http://cd.textfiles.com/nopv20/059A/EASYIC95.ZIP)
- EasyIcons 98 / IconEasel 98: [easyap.exe](http://cd.textfiles.com/windows-6pak/disk2/Icon-Editors/easyap.exe)

See also [Icon library](../i/icon-library.md).

## Documentation

None found yet.

## Samples

- [jim2icl.zip](http://cd.textfiles.com/winfiles/winfiles1/icons-vidgame/jim2icl.zip)
- [trektng.zip](http://cd.textfiles.com/winfiles/winfiles1/icons-tv/trektng.zip)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

This article currently covers the ICL format written by versions 3.01 through 3.2.1 of the original Easy Icons, for Windows 3.x. The previous known version, 2.0, does not write ICL files.

The apparent successors to Easy Icons are Easy Icons 95, then EasyIcons 98 + IconEasel 98. Easy Icons 95 is 16-bit Windows software that only runs on 32-bit Windows. Some versions of Easy Icons 95 might write the same ICL format, but this is undetermined. A different ICL format made by Easy Icons 95/98 apparently exists.

### Format details

The format is similar to [Norton Icon Editor's format](../i/icon-library-norton-icon-editor.md), but with not quite as many header fields zeroed out.

ASCII signature "`PT`" appears at offset 45.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Icon_library_(Easy_Icons)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_library_(Easy_Icons)), CC0
