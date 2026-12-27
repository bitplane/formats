---
id: stoll-create-files
name: "Stoll CREATE files (SDPF, SPF and others)"
also_known_as: ["SDPF", "SPEF", "SMF", "SII", "SGSF", "SLSF", "SPF", "SPFM1"]
kinds: ["vector"]
extensions: ["sdpf", "spef", "smf", "sii", "sgsf", "slsf", "spf", "spfm1", "pal"]
mime_types: []
platforms: ["Windows"]
developers: ["KARL MAYER STOLL"]
first_released: "<=2025"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Stoll CREATE files (SDPF, SPF and others)

The files of CREATE DESIGN and CREATE PLUS, KARL MAYER STOLL's programs for designing knitwear and turning the design into a program for its machines. There are nine kinds. Only their names and uses are known. A third program, [CREATE LITE](https://software.stoll.com/m1plus/quickstartguide/en/10558134539.html), also makes programs for the machines.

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

The maker offers the installers without an account:

- [CREATE PLUS](https://software.stoll.com/createplus/software_updates) 2.12.2600
- [CREATE DESIGN](https://software.stoll.com/createdesign/software_updates) 2.12.2600
- [CREATE LITE](https://software.stoll.com/createlite/software_updates) 2.12.2600

They need a licence on the maker's smart card, bought in a shop that needs an account. The maker [lists](https://software.stoll.com/m1plus/quickstartguide/en/10558134539.html) demo licences too: 180 days for CREATE PLUS, 90 days for the other two. None of the programs was run for this page.

## Related formats

- [Stoll M1plus pattern (MDV)](../s/stoll-m1plus-mdv.md): the older program's file

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.sii` is a picture and `.pal` a palette. Whether they are kinds in common use under another name isn't known.
- `.smf` is also [Serif DrawPlus](../d/drawplus.md), and `.spf` is also [SPIFF](../s/spiff.md), a kind of JPEG file, and a [cross stitch pattern](../s/stitch-spf-pattern.md).

## Sources

- Date: <https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html> (help for version 2.10, July 2025, which is a limit)
- [KARL MAYER STOLL: file types of CREATE](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html) (help for version 2.10, July 2025)
- KARL MAYER STOLL: downloads of [CREATE PLUS](https://software.stoll.com/createplus/software_updates), [CREATE DESIGN](https://software.stoll.com/createdesign/software_updates) and [CREATE LITE](https://software.stoll.com/createlite/software_updates), and [which program to choose](https://software.stoll.com/m1plus/quickstartguide/en/10558134539.html)
