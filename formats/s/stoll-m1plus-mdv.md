---
id: stoll-m1plus-mdv
name: "Stoll M1plus pattern (MDV)"
also_known_as: ["MDV"]
kinds: ["vector"]
extensions: ["mdv"]
mime_types: []
platforms: ["Windows"]
developers: ["Stoll"]
first_released: "<=2005"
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

# Stoll M1plus pattern (MDV)

The pattern file of M1plus, Stoll's design program for its flat knitting machines. It holds the whole pattern: the modules it uses, its parameters, the machine it is for, and settings of the program. Once the program for the machine has been made, that is in the file too.

The machine can't take an `.mdv`. The [machine program](../s/stoll-machine-program.md) has to be extracted from it first.

## How to recognise it

Only the ending is known.

## Versions and variants

Files named `globalparameters.mdv`, `globalparameters_B.mdv` or `globalparameters_` with the number of a machine type aren't patterns. They hold the default settings.

The older program M1 already used the ending: the book for [M1 version 3.5](https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf) (July 2005) names it. M1plus 7.9 opens all `.mdv` files [up to its own version](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/10740240907.html).

## What opens it

| Program | What it does |
|---|---|
| [M1plus](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (Stoll) | reads and writes |
| [CREATE PLUS](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html) (Stoll) | converts it, by way of an `.spfm1` file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the layout was found. Stoll's training book says what the file holds:

- [M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (PDF), chapter 5
- [Getting started with the pattern workstation M1](https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf) (PDF, 2005), of the older program

## Samples

None recorded yet.

## Original software

- [M1plus V8.0.022](https://software.stoll.com/m1plus/software_updates/) (October 2025), at its maker, without an account. It is [for Windows 10](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/8235743883.html). It needs a licence: up to 2021 on a [smart card of its own](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/8235535499.html), now [together with that of CREATE PLUS or CREATE LITE](https://software.stoll.com/m1plus/quickstartguide/en/10558134539.html)

It was not run for this page. No copy of the older M1 was found; it [came on CD or DVD for Windows XP](https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf).

## Related formats

- [Stoll machine program (SIN, JAC, SET, SETX)](../s/stoll-machine-program.md)
- [Stoll CREATE files](../s/stoll-create-files.md): of the program that came after M1plus

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf> (book for M1 version 3.5, 24 July 2005, which is a limit)
- [Stoll: M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf)
- [KARL MAYER STOLL: file types of CREATE](https://software.stoll.com/createplus/help/2.10/en-US/12325926923.html)
- [Stoll: getting started with M1](https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf)
- Stoll: [M1plus downloads](https://software.stoll.com/m1plus/software_updates/), [installing](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/8235743883.html), [smart card](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/8235535499.html), [version 7.9](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/10740240907.html) and [licences](https://software.stoll.com/m1plus/quickstartguide/en/10558134539.html)
