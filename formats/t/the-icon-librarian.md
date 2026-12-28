---
id: the-icon-librarian
name: "The Icon Librarian"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ilg", "til"]
mime_types: []
platforms: ["Windows"]
developers: ["Keith Ledbetter"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "The Icon Librarian"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering", "documentation"]
---

# The Icon Librarian

The Icon Librarian, by Keith Ledbetter, is a Windows 3.x program for making collections of [icon](../i/ico.md) graphics.

## How to recognise it

ILG: Unknown. Identification might be possible, but the format doesn't seem to have any distinctive markings.

TIL: It seems possible to distinguish TIL from [DIB](../b/bmp.md). The file size is a multiple of 744, and the same 40 bytes, beginning with (hex) `28 00 00 00 20 00 00 00 40`, appear every 744 bytes.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.til` | the icons of one library |
| `.ilg` | the names of all libraries and other data |

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- The Icon Librarian
  - v1.0: [Red Hot Shareware 93](https://archive.org/details/redhot93_3cd) → redcd2.zip → REDFILES/ILIB10.ZIP
  - v1.1: [ICNLIBR.ZIP](http://cd.textfiles.com/psl/pslv2nv11/WORDS/WIN/ICONS/ICNLIBR.ZIP)

## Documentation

None found.

## Samples

None recorded yet.

## Original software

- [The Icon Librarian 1.1](https://archive.org/details/ILIB_11_ZIP) (1993), shareware for Windows, on archive.org

## Related formats

- [ICO](../i/ico.md)
- [BMP](../b/bmp.md): the parts of a `.til` file look like a Windows bitmap without its file header

## Technical specification

What the ArchiveTeam wiki says:

### Format details

The program lets the user create multiple "libraries" of icon graphics. It maintains a single global ICONLIB.ILG file, and multiple .TIL files. A TIL file contains the graphics for one library. All other data, such as the names of the libraries, is stored in the central ILG file.

A TIL file is apparently just a sequence of structures, 744 bytes each. The structures resemble [DIBs](../b/bmp.md), but are not actually in that format. A DIB would be 1128 bytes in size, not 744.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/The_Icon_Librarian>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/The_Icon_Librarian), CC0
- <https://archive.org/details/ILIB_11_ZIP>
