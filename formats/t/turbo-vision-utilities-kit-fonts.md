---
id: turbo-vision-utilities-kit-fonts
name: "Turbo Vision Utilities Kit fonts"
also_known_as: ["Turbo Vision Utilities Kit Printer Font Editor", "Turbo Vision Utilities Kit VGA Font Editor"]
kinds: ["game graphics, sprite or bitmap font", "icon or cursor"]
extensions: ["pfe", "v12", "v14", "v16", "mce"]
mime_types: []
platforms: ["DOS"]
developers: ["Alexander Levitas"]
first_released: "<=1994"
date_basis: "sourced limit: `TVUTIL01.ZIP` on the disc Collection of Tools and Utilities is dated 12 April 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Turbo Vision Utilities Kit fonts

Fonts for the screen and the printer, and shapes for the mouse pointer. They come from the editors in the Turbo Vision Utilities Kit, a set of tools by Alexander Levitas for people who wrote DOS programs with Borland's Turbo Vision.

This page rests on TrID's list of file starts, and on a shop's list that names the kit.

## How to recognise it

By TrID's list, all three kinds start with 0A 1A, then 3 letters, then 1B 03 0C 0B and `AL`.

## Versions and variants

| Ending | Letters | Content | Files that TrID saw |
|---|---|---|---|
| `.pfe` | `PFE` | printer font | 6 |
| `.v12`, `.v14`, `.v16` | `VFE` | screen font for VGA | 4 |
| `.mce` | `MSE` | shape of the mouse pointer | 5 |

## What opens it

| Program | What it does |
|---|---|
| Turbo Vision Utilities Kit 1.0 (DOS) | the program itself |

## Documentation

- [Printer fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pfe-al.trid.xml), [screen fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vfe-al.trid.xml) and [mouse pointers](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mce-al.trid.xml) in TrID's list
- [List of Pascal tools at EMS](http://www.emsps.com/lists/pasutilv.htm): names the kit and its author

## Samples

None recorded yet.

## Original software

- `TURBOVIS/TVUTIL01.ZIP`, 961,415 bytes, April 1994, in [Collection of Tools and Utilities](https://archive.org/details/collection-of-tools-and-utilities) (1995): `Collection of Tools and Utilities.iso`. It was not opened for this page.

## Related formats

- [OpenType Bitmap Font (OTB)](../o/opentype-bitmap-font.md): bitmap letters inside a modern font

## Technical specification

No description of the layout was found. The two numbers in the endings of the screen fonts look like the height of a letter: 12, 14 or 16 rows. No source says so.

## Open questions and notes

- That `TVUTIL01.ZIP` is this kit rests on a search result, which names Alex Levitas and his Turbo Vision tools

## Sources

- Date: [Collection of Tools and Utilities](https://archive.org/details/collection-of-tools-and-utilities), date of `TVUTIL01.ZIP`
- [Printer fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pfe-al.trid.xml)
- [screen fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vfe-al.trid.xml)
- [mouse pointers](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mce-al.trid.xml)
- [List of Pascal tools at EMS](http://www.emsps.com/lists/pasutilv.htm)
