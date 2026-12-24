---
id: stoll-m1plus-mdv
name: "Stoll M1plus pattern (MDV)"
also_known_as: ["MDV"]
kinds: ["vector"]
extensions: ["mdv"]
mime_types: []
platforms: ["Windows"]
developers: ["Stoll"]
first_released: ""
date_basis: "no source"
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

# Stoll M1plus pattern (MDV)

The pattern file of M1plus, Stoll's design program for its flat knitting machines. It holds the whole pattern: the modules it uses, its parameters, the machine it is for, and settings of the program. Once the program for the machine has been made, that is in the file too.

The machine can't take an `.mdv`. The [machine program](../s/stoll-machine-program.md) has to be extracted from it first.

## How to recognise it

Only the ending is known.

## Versions and variants

Files named `globalparameters.mdv`, `globalparameters_B.mdv` or `globalparameters_` with the number of a machine type aren't patterns. They hold the default settings.

## What opens it

| Program | What it does |
|---|---|
| [M1plus](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (Stoll) | reads and writes |
| [CREATE PLUS](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html) (Stoll) | converts it, by way of an `.spfm1` file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the layout was found. Stoll's training book says what the file holds:

- [M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (PDF), chapter 5

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Stoll machine program (SIN, JAC, SET, SETX)](../s/stoll-machine-program.md)
- [Stoll CREATE files](../s/stoll-create-files.md): of the program that came after M1plus

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Stoll: M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf)
- [KARL MAYER STOLL: file types of CREATE](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html)
