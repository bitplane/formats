---
id: adex-img
name: "ADEX IMG"
also_known_as: []
kinds: ["raster"]
extensions: ["img", "rle"]
mime_types: []
platforms: []
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ADEX IMG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# ADEX IMG

ADEX .IMG is a raster graphics format associated with ChromaGraph graphics cards by ADEX Corporation.

The third-party [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) software supports the format at least as far back as v1.5.1, so the format dates to 1991 or earlier.

Ed. note: Almost all the information in this article comes from non-authoritative sources, mainly Image Alchemy.

## How to recognise it

Files are observed to start with ASCII "`PICT`", followed by the byte 0x00 (for a non-compressed image) or 0x01 (RLE compressed).

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) (read/write)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

It's difficult to find any information about ADEX ChromaGraph. We can confirm the existence of:
- A product named "ADEX ChromaGraph II" (source: <http://www.mcamafia.de/mcapage0/adflist5.htm)>
- A company named Adex Corp., of San Jose, CA, whose products include ADEX ChromaTron monitors and ADEX 8514 graphics boards (source: <http://cd.textfiles.com/ems/emspro20/disk4/PRODUCTS/TEXT/DATABASE.TXT)> (source: [PC Magazine article, June 25, 1991, p. 110-](https://books.google.com/books?id=DXn-87kyJksC&lpg=PT115&pg=PT113#v=onepage&q&f=false))

## Open questions and notes

- PNGCrushCS's AdexImage entry uses a made-up "ADEX" header
- not credited
- the closed Image Alchemy also reads the format

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ADEX_IMG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ADEX_IMG), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 19
