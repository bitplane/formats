---
id: drafix-1-drawing
name: "Drafix 1 drawing"
also_known_as: ["Drafix"]
kinds: ["vector"]
extensions: ["dwg"]
mime_types: []
platforms: ["DOS", "Atari ST"]
developers: ["Foresight Resources"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification"]
---

# Drafix 1 drawing

Drawings from Drafix 1, a 2D CAD program by Foresight Resources of Kansas City. It began on DOS and came to the Atari ST by April 1989. It has nothing to do with AutoCAD's [DWG](dwg-autocad-drawing.md), though the extension is the same.

## How to recognise it

The file starts with the text `Drafix-II gpsi/lgp 913-841-1121` and a zero byte.

## Versions and variants

| Version | Date | Source |
|---|---|---|
| Drafix 1.0, Atari ST | by April 1989 | [ST-Log](https://www.atarimagazines.com/st-log/issue30/80_1_REVIEW_DRAFIX_1.0.php) |

The DOS version's files were not seen.

## What opens it

| Program | What it does |
|---|---|
| Drafix 1 (DOS, Atari ST) | original program |
| `DFXPORT`, with the Atari version | turns drawings into its own ASCII form and back |

Neither was run for this page.

## Documentation

None found.

## Samples

- 7 drawings with the Atari ST program below

## Original software

- [Drafix 1 version 1.00 for the Atari ST](https://archive.org/download/atarist-super-gau/SuperGAU.iso/ST_USER1%2FUSER_016.LZH), from the [SuperGAU CD](https://archive.org/details/atarist-super-gau) on archive.org

## Related formats

- [Drafix Windows CAD](drafix-windows-cad.md): the later Windows program, a different format

## Technical specification

Only the start was looked at, in the 7 Atari samples. Numbers have the high byte first, and real numbers are IEEE floats.

| Offset | Contents |
|---|---|
| 0 | `Drafix-II gpsi/lgp 913-841-1121`, ended by 0 |
| 34 | settings, as 4-byte floats |
| 94, 126, 158, 222 | texts about the drawing, padded with zeros: title, subject, maker and revision. Four of the samples have `Drafix 1`, `Micro CAD`, `Foresight Resources` and `1.00`; another has `Jig table`, `Batteries not included` and `4054A` |

The path the drawing was saved under follows, then more settings, then the objects. Texts can be read there as plain ASCII, ended by `0A 00`.

## Open questions and notes

- What the fields in the head are for is read from their contents. They may be named otherwise in the program.
- One sample has the date 15 December 1985 in its revision field, before the copyright notice of 1986.
- The objects were not worked out. The ASCII form from `DFXPORT` should show what they are.
- Files made on DOS may have the low byte first.

## Sources

- Date: copyright notice of 1986 in `DFXPORT`, in the Atari ST program above
- [ST-Log 30, April 1989: review of Drafix 1.0](https://www.atarimagazines.com/st-log/issue30/80_1_REVIEW_DRAFIX_1.0.php)
- [SuperGAU CD](https://archive.org/details/atarist-super-gau) on archive.org
