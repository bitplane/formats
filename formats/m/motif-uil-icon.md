---
id: motif-uil-icon
name: "Motif UIL icon"
also_known_as: []
kinds: ["text or character art"]
extensions: ["uil"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Motif UIL icon

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ImageMagick | writes |
| Motif UIL compiler (open source) | partial: part of Motif: compiles the icon into a program's resource file, does not convert it to a picture; not read in source |
| ImageMagick |  |
| netpbm pamtouil | writes only: both only write it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://imagemagick.org/script/formats.php>

## Samples

- any can be made with netpbm's pamtouil

## Original software

- netpbm pamtouil, ImageMagick; any, open source; full program
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- plain text: a colour table and rows of characters, much like XPM. Easy, but there is little call for it
- counted as read by ImageMagick, which only writes it

## Sources

- Date: no source
- <https://sources.debian.org/src/motif/2.3.8-5/lib/Mrm/Mrmicon.c>
- [im: `coders/uil.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/uil.c)
- <https://man.archlinux.org/man/pamtouil.1.en>
- <https://manpages.debian.org/wheezy/netpbm/ppmtouil.1.en.html> ::
