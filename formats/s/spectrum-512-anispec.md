---
id: spectrum-512-anispec
name: "Spectrum 512 Anispec"
also_known_as: []
kinds: ["animation"]
extensions: ["sps"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "<=1988"
date_basis: "sourced limit: a magazine that names the program"
registry_ids:
  just_solve: "Spectrum 512 Anispec"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# Spectrum 512 Anispec

Spectrum 512 Anispec is apparently an animation format for Atari computers.

It is not to be confused with [Spectrum 512 (Smooshed)](https://fileformats.archiveteam.org/wiki/Spectrum_512_formats), a similar format that also uses the .SPS file extension.

## How to recognise it

Files begin with ASCII "`SS`".

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Anispec (Atari ST, closed) | the program itself |

No other program that opens the animations was found.

## Documentation

- Notes: "ST Picture Formats" (incomplete)

### More links

- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats) (has incomplete specifications) (If not listed, look in the [Spectrum 512 Smooshed](https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Smooshed_file_format) article.)

## Samples

None recorded yet.

## Original software

- [Atari archive of the University of Michigan](https://archive.org/details/umich-atari-archive) at the Internet Archive has Anispec as `anispec.lzh` in the folder `Graphics`. Its list also names an "animated Spectrum demo" that needs Anispec
- [Manual of Spectrum 512](https://archive.org/details/spectrum-512-manual-1987) (1987), the paint program whose pictures Anispec uses

The program was not opened for this page.

## Related formats

- [Spectrum 512](../s/spectrum-512.md): the picture format, with a smooshed kind that uses the same extension

## Technical specification

Not written yet.

## Open questions and notes

- A magazine of 1988 gives another ending, `.SPD`, to the files of Anispec: "Anispec Spectrum 512 delta". Whether these are the animations is not known.
- PNGCrushCS has a request for this format: [issue 866](https://github.com/Hawkynt/PNGCrushCS/issues/866)
- The Atari Forum wiki's page on smooshed files names Anispec as a program that reads them. It does not describe the animation files.

## Sources

- Date: [START, November 1988](https://archive.org/details/startissue03winter1986): list of file endings
- [Atari archive of the University of Michigan](https://archive.org/details/umich-atari-archive) at the Internet Archive: list of its files
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Spectrum_512_Anispec), CC0
- <https://archive.org/details/spectrum-512-manual-1987>
- <https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Smooshed_file_format>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
