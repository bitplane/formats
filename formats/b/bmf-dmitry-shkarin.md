---
id: bmf-dmitry-shkarin
name: "BMF (Dmitry Shkarin)"
also_known_as: ["BMF"]
kinds: ["raster"]
extensions: ["bmf"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Dmitry Shkarin"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "BMF (Dmitry Shkarin)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# BMF (Dmitry Shkarin)

A packing method for pictures, with or without loss, and the program of the same name by Dmitry Shkarin. It is a one-person project that was never widely used.

## How to recognise it

The file starts `81 8A`, says the wiki.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 0.1 | 28 March 1998 | not found | [compression.ru](http://compression.ru/ds/) |
| 0.21 | 24 June 1998 | not found | [compression.ru](http://compression.ru/ds/) |
| 0.3 | 7 September 1998 | not found | [compression.ru](http://compression.ru/ds/) |
| 0.4 | 26 December 1998 | not found | [compression.ru](http://compression.ru/ds/) |
| 0.5 | 10 April 1999 | not found | [compression.ru](http://compression.ru/ds/) |
| 1.0 | 28 May 1999 | not found | [compression.ru](http://compression.ru/ds/) |
| 1.1 | 26 September 1999 | The version that the free viewer reads | [compression.ru](http://compression.ru/ds/) |
| 2.0 | 29 April 2009 | not found | [encode.ru, archived](https://web.archive.org/web/2012/http://encode.ru/threads/351-BMF-2-0-(Apr-29-2009)) |
| 2.01 | 24 May 2010 | not found | [compression.ru](http://compression.ru/ds/) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | needs a closed or Windows-only part |

### From the ArchiveTeam wiki

- [List of versions](http://compression.ru/ds/) (Russian)
- [Version 0.50, older archive](http://www.manmrk.net/tutorials/compress/downloads/bmf_050b.zip)

## Documentation

- [Dmitry Shkarin's page](http://compression.ru/ds/), in Russian
- [Announcement of BMF 2.0](https://web.archive.org/web/2012/http://encode.ru/threads/351-BMF-2-0-(Apr-29-2009)), archived copy

## Samples

None recorded yet.

## Original software

- [BMF, versions 0.1 to 2.01](http://compression.ru/ds/), full programs, on the page of the maker. `BMF_read` for 1.1 and `bmf201read.rar` for 2.01 are libraries that unpack the files

None of them was opened for this page.

## Related formats

None found yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 541](https://github.com/Hawkynt/PNGCrushCS/issues/541)
- The page lists `BMFView/DOS` for version 1.1 and `BMF_read`, which reads the same versions. Whether source code comes with them was not found.
- The page says that the program reads GIF, TGA, BMP, PNM, RAS and RAW and writes TGA, BMP, PNM and RAW.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BMF_(Dmitry_Shkarin)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BMF_(Dmitry_Shkarin)), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 66
- [Dmitry Shkarin's page](http://compression.ru/ds/)
