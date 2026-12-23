---
id: bmf-dmitry-shkarin
name: "BMF (Dmitry Shkarin)"
also_known_as: []
kinds: ["raster"]
extensions: ["bmf"]
mime_types: []
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "BMF (Dmitry Shkarin)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# BMF (Dmitry Shkarin)

BMF is an image compression format produced by a program of the same name, written by Dmitry Shkarin. The first version was apparently released in 1998. It offers lossless and lossy (called "near-lossless") compression modes. There was a "version 2" released in 2009. A cryptic remark by Shkarin that "BMF v.2.0 does not exist, there are only separate codecs for it" (source: <https://web.archive.org/web/20150424050022/http://encode.ru/threads/1031-bruteCM-compressor#post20041)> may indicate that version 2 is something comparable to a container format for image files; however, the format is proprietary, so this cannot be verified.

BMF was never in wide use, and is best described as a hobbyist format.

## How to recognise it

BMF files apparently start with bytes `0x81 0x8a`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [List of versions](http://compression.ru/ds/) (Russian)
- [Version 0.50, older archive](http://www.manmrk.net/tutorials/compress/downloads/bmf_050b.zip)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (v1.x only?)

## Documentation

### More links

- [Homepage](http://compression.ru/ds/) (Russian)
- [BMF 2.0 (Apr 29, 2009)](https://web.archive.org/web/20160409222033/<http://encode.ru/threads/351-BMF-2-0-(Apr-29-2009))>
- [Dmitry Shkarin](https://en.wikipedia.org/wiki/Dmitry_Shkarin)

## Samples

None recorded yet.

## Original software

- BMF, several versions; DOS or Windows console, not stated which; full program
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #541 (BMF (Dmitry Shkarin))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BMF_(Dmitry_Shkarin)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BMF_(Dmitry_Shkarin)), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 66
