---
id: stoll-machine-program
name: "Stoll machine program (SIN, JAC, SET, SETX)"
also_known_as: ["Sintral", "SIN", "JAC", "SET", "SETX"]
kinds: ["vector"]
extensions: ["sin", "jac", "set", "setx"]
mime_types: []
platforms: []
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

# Stoll machine program (SIN, JAC, SET, SETX)

What a Stoll flat knitting machine runs. A pattern is in three files that belong together: the program, the needle choice, and the settings.

## How to recognise it

Only the ending is known.

## Versions and variants

| Ending | Holds |
|---|---|
| `.sin` | the program, in Stoll's language Sintral |
| `.jac` | the jacquard, the needles that work. One drawing in Stoll's book has it as `.jaq` |
| `.set` | settings, of the kind "Setup 1" |
| `.setx` | settings, of the kind "Setup 2", for OKC machines from system V_OKC_002.001.000. This is an XML file |

With Setup 2 the three files are put in one `.zip`.

## What opens it

| Program | What it does |
|---|---|
| [M1plus](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (Stoll) | makes the files and extracts them from a pattern |
| Stoll's machines | run them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout. Stoll's training book says what the files are for:

- [M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf) (PDF), chapters 5 and 6

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Stoll M1plus pattern (MDV)](../s/stoll-m1plus-mdv.md): the pattern they come from

## Technical specification

No description of the layout was found.

## Open questions and notes

- `.set` is the ending of many other files.

## Sources

- Date: no source
- [Stoll: M1plus training](https://nfc.stoll.com/faq/253492_06_train_en.pdf)
