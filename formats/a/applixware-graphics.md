---
id: applixware-graphics
name: "Applixware Graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["ag"]
mime_types: []
platforms: []
developers: ["Applix"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "Applixware Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples"]
---

# Applixware Graphics

Applixware Graphics format, or Applixware Graphic, is a vector graphics format associated with the Applixware office software suite. Applixware is currently owned by a subsidiary named Vistasource.

It is distinct from [Applixware Bitmap](../a/applixware-bitmap.md) format.

## How to recognise it

The file begins with the text `*BEGIN GRAPHICS `. The extension is `.ag`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 4.3, 4.4 and 5.0 | not found | The same text format; earlier versions were not found described | [Applix's description](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html) |

## What opens it

No open reader for the full picture was found.

## Documentation

- [Applixware Graphics file format](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html), archived copy of the full description; the original page is gone

### More links

- [Applixware Graphics ELF Reference](http://www.vistasource.com/doc/elf/gr_elf_hel.pdf) - Confirms the format's existence
- [Applixware](https://en.wikipedia.org/wiki/Applixware)
- [Vistasource website](http://www.vistasource.com/)

## Samples

None recorded yet.

## Original software

- ApplixWare 4.3.7 (1997); Linux; full program
- Where: ApplixWare For Red Hat Linux 4.3.7 on archive.org

## Related formats

- [Applixware Bitmap](../a/applixware-bitmap.md): pixel pictures from the same programs

## Technical specification

From Applix's own description. The file is ASCII text with lines of up to 255 characters. It is made of words of a few kinds: keywords, which ignore upper and lower case; numbers; strings in double quotes, with a backslash as escape; comments after `#`; words with `*` in front that mark the parts of the file; and pictures. The drawing is a list of objects with their settings.

Pictures inside a drawing are described on the [Applixware Bitmap](../a/applixware-bitmap.md) page.

## Open questions and notes

- a published layout exists, so this is a reader to write and not a puzzle

## Sources

- Date: <https://archive.org/details/applixware-rh-437>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Applixware_Graphics), CC0
- <https://archive.org/details/applixware-rh-437>
- [Applixware Graphics file format](https://web.archive.org/web/2020/https://hwiegman.home.xs4all.nl/fileformats/A/ag/gefileformat4.40.html), archived copy
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Applixware Graphic`
