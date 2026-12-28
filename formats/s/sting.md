---
id: sting
name: "STiNG"
also_known_as: []
kinds: ["raster"]
extensions: ["stn"]
mime_types: []
platforms: []
developers: ["Iterated Systems"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "STiNG"
  pronom: []
  wikidata: ["Q111395863"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# STiNG

The STiNG file format was developed by Iterated Systems to provide resolution-on-demand images. Image resolution can be specified at the time of output. A still image format which combines fractal encoding with wavelet compression. (source: <https://books.google.com/books?id=Rfch7R2SmMEC&lpg=PA10&ots=EXLvliATAy&dq=STiNG&pg=PA10>) (source: <https://www.bizjournals.com/atlanta/stories/1998/08/31/newscolumn7.html>) (source: <https://en.wikipedia.org/wiki/Genuine_Fractals>) (source: <https://www.latimes.com/archives/la-xpm-1998-dec-14-fi-53860-story.html>) Purchased by OnOne Software in 2005. (source: <https://web.archive.org/web/20090124133324/http://www.ononesoftware.com/downloads/pdf/eval_guide_GenuineFractals5.pdf>)

## How to recognise it

Files start with `STNG` (`53 54 4E 47`).

## Versions and variants

None recorded.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Genuine Fractals plug-in for Photoshop | original program: Adobe forum answers name nothing else |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Genuine Fractals Readers](https://web.archive.org/web/20061005090303/http://www.ononesoftware.com/download.php)

## Documentation

- Notes: none found

## Samples

None recorded yet.

## Original software

- [Genuine Fractals 2.0](https://archive.org/details/Genuine_Fractals_2.0_AltaMira_Group_Macintosh_PowerPC) by the Altamira Group, for the Macintosh. It is a plug-in, so Photoshop is needed too. It was not opened for this page

## Related formats

- Compression: Iterated Systems FIF (fractal)

## Technical specification

What the ArchiveTeam wiki says:

### File Information

The STN file format is based on patented STiNG technology and has the extension “.stn”. The STN format provides lossless encoding at about 2:1 (and up to 10:1) file size reduction or visually lossless encoding at typical 5:1 (and up to 30:1) or more file size reduction. The STN format also gives you the ability to crop and scale an image for multiple purposes.

Replaced [Fractal Image Format](../f/fractal-image-format.md)
STN files begin with the ascii `STNG`

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 581](https://github.com/Hawkynt/PNGCrushCS/issues/581)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/STiNG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STiNG), CC0
- <https://community.adobe.com/t5/photoshop-ecosystem-discussions/convert-stn-to-jpg/m-p/14473788>
- <https://en.wikipedia.org/wiki/Genuine_Fractals>
- <https://archive.org/details/Genuine_Fractals_2.0_AltaMira_Group_Macintosh_PowerPC>
