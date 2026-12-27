---
id: punto-pdc-embroidery
name: "Punto PDC embroidery"
also_known_as: ["PDC", "PDOC"]
kinds: ["vector"]
extensions: ["pdc"]
mime_types: []
platforms: []
developers: []
first_released: "<=2023"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "documentation", "original software", "reverse engineering"]
---

# Punto PDC embroidery

The working file of the embroidery program Punto. It holds what the program needs to go on with a design, not stitches for a machine.

## How to recognise it

A [developer who looked into one file](https://github.com/EmbroidePy/pyembroidery/issues/168) says that it opens with a tag `PDOC` and then a version number, 190 in that file. `.pdc` is also Pebble's [Draw Command](../p/pebble-draw-command.md) picture.

## Versions and variants

Only version 190 has been seen.

## What opens it

| Program | What it does |
|---|---|
| Punto | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pyembroidery, issue 168](https://github.com/EmbroidePy/pyembroidery/issues/168) (December 2023): what this page is based on

Two searches found no other layout and no open reader.

## Samples

- [One example](https://github.com/EmbroidePy/pyembroidery/issues/168), attached to the same issue. It has no licence.

## Original software

Punto. Three searches found neither the program nor its maker.

## Related formats

None recorded yet.

## Technical specification

From the issue. No code goes with it, and nobody has checked it.

| Part | What it is |
|---|---|
| Tags | a tree of named tags: `B_` opens one and `E_` closes it, a little like XML |
| Start | `PDOC`, the version, the frame of the document, then `Doc7` |
| `PESStreamDataTag` | bytes written as hexadecimal text. In this file they give an Apple property list in XML, not a PES or PEC file as the name suggests |
| `B_SECT4` | several binary blocks with 5-byte codes that often repeat; their meaning isn't known |

The developer takes the blocks for shapes that the program turns into stitches later. No stitches or thread colours were found.

## Open questions and notes

- Who made Punto, and whether [Proel's](../p/proel-embroidery.md) PUM has anything to do with it. One digitizing company's list gives PUM to Punto.

## Sources

- Date: <https://github.com/EmbroidePy/pyembroidery/issues/168> (1 December 2023)
- [pyembroidery, issue 168](https://github.com/EmbroidePy/pyembroidery/issues/168)
- [Table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) (Spanish): PDC as the working file of Punto
- [ZDigitizing: file formats](https://zdigitizing.com/machine-embroidery-file-formats/): PUM as Punto's
