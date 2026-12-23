---
id: clear
name: "Clear (RISC OS graphics format)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["John Kortink"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Clear (RISC OS graphics format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# Clear (RISC OS graphics format)

A picture format for RISC OS computers by John Kortink. It holds pixels with 1, 2, 4, 8 or 24 bits.

## How to recognise it

There is no known signature. On RISC OS the files have the type `690`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| !Translator (RISC OS) | original program |
| ChangeFSI (Acorn, RISC OS) | another old program: reads Clear at 1, 2, 4, 8 and 24 bits per pixel, file type 690; writes Sprite or JPEG |

### From the ArchiveTeam wiki

- [Translator](http://www.zeridajh.org/software/translator/index.htm) (RISC OS only)
- [SPRtools](https://armclub.org.uk/free/) - clr2spr, spr2clr, clr_info

## Documentation

- [Translator](http://www.zeridajh.org/software/translator/index.htm), John Kortink's converter, which reads and writes Clear
- [ChangeFSI: formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [SPRtools](https://armclub.org.uk/free/), more programs for it

## Samples

None recorded yet.

## Original software

- !Translator, and SPRtools (spr2clr, clr2spr); RISC OS; SPRtools also Unix and Win32; full program

## Related formats

- [Acorn sprite](../a/acorn-sprite.md): the usual picture format of RISC OS

## Technical specification

Not written yet.

## Open questions and notes

- The layout may be described inside the download of Translator, which was not opened.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Clear_(RISC_OS_graphics_format)), CC0
- <http://www.zeridajh.org/software/translator/index.htm>
- <https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats>
