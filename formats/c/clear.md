---
id: clear
name: "Clear (RISC OS graphics format)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Clear (RISC OS graphics format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "samples", "reverse engineering"]
---

# Clear (RISC OS graphics format)

Clear is a raster graphics format associated with the RISC OS application named Translator, or possibly some predecessor of it. It was developed by John Kortink. Translator may also be spelled "!Translator", "Translatr", or "!Translatr".

The [RISC OS filetype](https://fileformats.archiveteam.org/wiki/RISC_OS_filetype) is 690. Clear files have no signature, and cannot easily be identified from their contents.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| !Translator (RISC OS) | original program |
| ChangeFSI (Acorn, RISC OS) | another old program: reads Clear at 1, 2, 4, 8 and 24 bits per pixel, file type 690; writes Sprite or JPEG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Translator](http://www.zeridajh.org/software/translator/index.htm) (RISC OS only)
- [SPRtools](https://armclub.org.uk/free/) - clr2spr, spr2clr, clr_info

## Documentation

- [Translator](http://www.zeridajh.org/software/translator/index.htm): translator_830.bin → !Translatr/Docs/Guide, section titled "The Clear file format"
- There is some information in the clear.h file from the [SPRtools](https://armclub.org.uk/free/) source code.

- Notes: Translator's distribution

## Samples

None recorded yet.

## Original software

- !Translator, and SPRtools (spr2clr, clr2spr); RISC OS; SPRtools also Unix and Win32; full program
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #799 (Clear (RISC OS Translator))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Clear_(RISC_OS_graphics_format)), CC0
- <http://www.zeridajh.org/software/translator/index.htm>
- <https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats>
- <http://www.zeridajh.org/software/translator/index.htm> data/p3/obtain/hits.json
