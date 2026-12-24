---
id: render-bender-animation
name: "Render Bender animation"
also_known_as: []
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Clares Micro Supplies"]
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
needs: ["date", "samples", "specification"]
---

# Render Bender animation

Films from Render Bender, a program for Acorn's 32-bit computers that draws scenes in three dimensions. Its part Animator puts pictures in a row and packs them. Of each picture it only keeps what is different from the last one.

## How to recognise it

On RISC OS the file has the type `D57`, named `RendAnim`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Animator, part of Render Bender | makes the films |
| Converter, part of Render Bender | takes single pictures out of them |
| Translator, by John Kortink | named in a list of file types |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graphics on the ARM, chapter 13](https://riscos.com/support/users/grapharm/chap13.htm), by Roger Amos: how the program works

## Samples

None recorded yet.

## Original software

- [Render Bender](https://www.computinghistory.org.uk/det/21572/Render-Bender/), at the Centre for Computing History

## Related formats

- [Ace Film](../a/ace-film.md): films by another maker

## Technical specification

None found.

## Open questions and notes

Single pictures of the program are packed too, and have the type `D58`, `RendPic`. ProArtisan by the same maker uses the same packing.

## Sources

- Date: no source
- [List of RISC OS file types](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [Graphics on the ARM, chapter 13](https://riscos.com/support/users/grapharm/chap13.htm)
