---
id: render-bender-animation
name: "Render Bender animation"
also_known_as: []
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Clares Micro Supplies"]
first_released: "<=1989"
date_basis: "sourced limit: a review of the new program in Risc User, May 1989"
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

No versions of the format are recorded. Render Bender II was reviewed in November 1991.

## What opens it

| Program | What it does |
|---|---|
| Animator, part of Render Bender | makes the films |
| Converter, part of Render Bender | takes single pictures out of them |
| Translator, by John Kortink | named in a list of file types |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graphics on the ARM, chapter 13](https://riscos.com/support/users/grapharm/chap13.htm), by Roger Amos: how the program works
- [Risc User, May 1989](https://archive.org/stream/eu_RiscUser_1989-05_OCR/RiscUser_1989-05_OCR_djvu.txt), pages 5 to 7: review. The two discs came with a manual of about 80 pages, and a simple BASIC program could play the films without Render Bender
- [Risc User, November 1991](https://archive.org/details/risc-user-vol-5-iss-01-1991-november): review of Render Bender II

## Samples

None recorded yet.

## Original software

- [Render Bender](https://www.computinghistory.org.uk/det/21572/Render-Bender/), at the Centre for Computing History. No copy to download was found

## Related formats

- [Ace Film](../a/ace-film.md): films by another maker

## Technical specification

None found.

## Open questions and notes

Single pictures of the program are packed too, and have the type `D58`, `RendPic`. ProArtisan by the same maker uses the same packing.

## Sources

- Date: [Risc User, May 1989](https://archive.org/stream/eu_RiscUser_1989-05_OCR/RiscUser_1989-05_OCR_djvu.txt)
- [List of RISC OS file types](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [Graphics on the ARM, chapter 13](https://riscos.com/support/users/grapharm/chap13.htm)
