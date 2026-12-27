---
id: stoll-machine-program
name: "Stoll machine program (SIN, JAC, SET, SETX)"
also_known_as: ["Sintral", "SIN", "JAC", "SET", "SETX"]
kinds: ["vector"]
extensions: ["sin", "jac", "set", "setx"]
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

# Stoll machine program (SIN, JAC, SET, SETX)

What a Stoll flat knitting machine runs. A pattern is in three files that belong together: the program, the needle choice, and the settings.

## How to recognise it

The `.sin` and the `.jac` are text. Stoll's help shows a [Sintral program](https://nfc.stoll.com/faq/ckc_userguide/en/9046169227.html) with numbered lines, `C` for a remark, and the words `START` and `END`. No signature is known for the settings.

## Versions and variants

| Ending | Holds |
|---|---|
| `.sin` | the program, in Stoll's language Sintral |
| `.jac` | the jacquard, the needles that work. One drawing in Stoll's book has it as `.jaq` |
| `.set` | settings, of the kind "Setup 1" |
| `.setx` | settings, of the kind "Setup 2", for OKC machines from system V_OKC_002.001.000. This is an XML file |

With Setup 2 the three files are put in one `.zip`.

The language is older than the files on a PC. An Italian [course in BASIC](https://archive.org/details/parla-basic) of about 1984 prints a Sintral program (part 2, figure 26) that ran on a Stoll machine from punched tape.

## What opens it

| Program | What it does |
|---|---|
| [M1plus](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (Stoll) | makes the files and extracts them from a pattern |
| [M1](https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf) (Stoll, Windows XP) | the program before M1plus. It extracts the files too, and shows the `.jac` as text or as a picture |
| Stoll's machines | run them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout. Stoll's training book says what the files are for:

- [M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (PDF), chapters 5 and 6
- [Getting started with the pattern workstation M1](https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf) (PDF, 2005)
- The language Sintral in Stoll's help: [a program and the main commands](https://nfc.stoll.com/faq/ckc_userguide/en/9046169227.html), [commands that give a program its structure](https://nfc.stoll.com/PPS_userguide/en-US/8946196619.html) and [commands typed at the machine](https://nfc.stoll.com/PPS_userguide/en-US/8947095819.html)

## Samples

None recorded yet.

## Original software

- [M1plus V8.0.022](https://software.stoll.com/m1plus/software_updates/) (October 2025), at its maker, without an account. It is [for Windows 10](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/8235743883.html) and needs a licence on a smart card
- [CREATE PLUS](https://software.stoll.com/createplus/software_updates), the newer program. It needs a licence as well

None of them was run for this page.

## Related formats

- [Stoll M1plus pattern (MDV)](../s/stoll-m1plus-mdv.md): the pattern they come from

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.set` is the ending of many other files.

## Sources

- Date: <https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf> (book for M1 version 3.5, 24 July 2005, names `.sin`, `.jac` and `.set`, which is a limit)
- [Stoll: M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf)
- [Stoll: getting started with M1](https://nfc.stoll.com/faq/229256_04_grundkurs_gb.pdf)
- Stoll's help on Sintral: [program](https://nfc.stoll.com/faq/ckc_userguide/en/9046169227.html), [structure](https://nfc.stoll.com/PPS_userguide/en-US/8946196619.html) and [direct commands](https://nfc.stoll.com/PPS_userguide/en-US/8947095819.html)
- [Parla BASIC](https://archive.org/details/parla-basic), part 2, pages on knitting
- Stoll: [M1plus downloads](https://software.stoll.com/m1plus/software_updates/) and [installing](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/8235743883.html), [CREATE PLUS](https://software.stoll.com/createplus/software_updates)
