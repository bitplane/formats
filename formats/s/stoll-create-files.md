---
id: stoll-create-files
name: "Stoll CREATE files (SDPF, SPF and others)"
also_known_as: ["SDPF", "SPEF", "SMF", "SII", "SGSF", "SLSF", "SPF", "SPFM1"]
kinds: ["vector"]
extensions: ["sdpf", "spef", "smf", "sii", "sgsf", "slsf", "spf", "spfm1", "pal"]
mime_types: []
platforms: []
developers: ["KARL MAYER STOLL"]
first_released: ""
date_basis: "no source; the help of July 2025 is a limit"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Stoll CREATE files (SDPF, SPF and others)

The files of CREATE DESIGN and CREATE PLUS, KARL MAYER STOLL's programs for designing knitwear and turning the design into a program for its machines. There are nine kinds. Only their names and uses are known.

## How to recognise it

Only the ending is known.

## Versions and variants

| Ending | Name | Holds |
|---|---|---|
| `.sdpf` | Stoll Design Project File | a design project, for both programs |
| `.spef` | Stoll Pattern Element File | a part of a pattern |
| `.smf` | Stoll Module File | knitting elements such as modules |
| `.sii` | Stoll Image Import File | a picture with fewer colours |
| `.sgsf` | Stoll Grading Shape File | the shape of a piece in its sizes |
| `.slsf` | Stoll Line Shape File | a shape made of lines |
| `.spf` | Stoll Pattern File | a technical pattern, of CREATE PLUS |
| `.spfm1` | Stoll M1plus Pattern File | an older `.mdv` pattern on its way into CREATE PLUS |
| `.pal` | Stoll Farbpalette | a list of colours |

## What opens it

| Program | What it does |
|---|---|
| [CREATE DESIGN and CREATE PLUS](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html) | read and write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the layouts was found. The list of kinds is in the help:

- [CREATE help 2.10: file types](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Stoll M1plus pattern (MDV)](../s/stoll-m1plus-mdv.md): the older program's file

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.sii` is a picture and `.pal` a palette. Whether they are kinds in common use under another name isn't known.
- `.smf` is also [Serif DrawPlus](../d/drawplus.md), and `.spf` is also [SPIFF](../s/spiff.md), a kind of JPEG file, and a [cross stitch pattern](../s/stitch-spf-pattern.md).

## Sources

- Date: no source
- [KARL MAYER STOLL: file types of CREATE](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html) (help for version 2.10, July 2025)
