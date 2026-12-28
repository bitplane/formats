---
id: manga-studio
name: "Manga Studio"
also_known_as: ["Comic Studio"]
kinds: ["raster"]
extensions: ["cst", "cpg"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Celsys"]
first_released: "2001"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: "Manga Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "specification", "reverse engineering"]
---

# Manga Studio

Comic pages from Comic Studio, a drawing program by the Japanese company Celsys. It was sold in the West as Manga Studio, first by E Frontier and then by Smith Micro. A page is a `.cpg` file, and a story made of several pages has a `.cst` file. The later program Clip Studio Paint, sold for a while as "Manga Studio 5", has [its own format](../m/manga-studio-5-lip.md).

## How to recognise it

The extensions are `.cpg` for a page and `.cst` for a story. No signature is known.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Comic Studio | 2001 | First release, in Japan. Early versions were for black-and-white pages with spot colours | [Wikipedia](https://en.wikipedia.org/wiki/Clip_Studio_Paint) |
| Version 4 | not found | Full colour | [Wikipedia](https://en.wikipedia.org/wiki/Clip_Studio_Paint) |

How the file format changed between versions is not known.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Comic Studio / Manga Studio up to version 4 | the original program |
| Manga Studio 5 (closed) | opens a `.cpg` page, though some layers may not come over as they were. The EX edition also opens a `.cst` story and turns it into files of its own kind ([user guide](https://archive.org/details/manga-studio-5.0.4-user-guide)) |

## Documentation

None found for the file format.

- [Clip Studio Paint on Wikipedia](https://en.wikipedia.org/wiki/Clip_Studio_Paint): covers the older programs too

## Samples

- [Manga Studio EX 4 demo](https://archive.org/details/manga-studio-ex-demo-4-e) → `MangaStudio EX Demo 4E.rar`, under `Settings/Page` and `Settings/Material/Panel Material`: many small `.cpg` files of about 1 KB, dated February 2009. They came with the program. No `.cst` was found

## Original software

- [Manga Studio 3.0 Debut](https://archive.org/details/ms-debut), for Windows
- [Manga Studio EX 4 demo](https://archive.org/details/manga-studio-ex-demo-4-e) (2009), for Windows
- [Manga Studio EX 4.0](https://archive.org/details/msex-405), for Windows

None of them was opened for this page.

## Related formats

- [Manga Studio 5](../m/manga-studio-5-lip.md): the files of the next version
- [Clip Studio Paint](../c/clip-studio-paint.md): the later program by the same company

## Technical specification

Not written yet.

## Open questions and notes

- Whether today's Clip Studio Paint still opens `.cpg` and `.cst` files was not checked.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Manga_Studio), CC0
- <https://archive.org/details/ms-debut>
- Date: <https://en.wikipedia.org/wiki/Clip_Studio_Paint>
- [Manga Studio EX 4 demo](https://archive.org/details/manga-studio-ex-demo-4-e): the list of its files
- [Manga Studio 5.0.4 User Guide](https://archive.org/details/manga-studio-5.0.4-user-guide): what version 5 opens
