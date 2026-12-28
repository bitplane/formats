---
id: portfolio-catalog
name: "Portfolio catalog"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["fdb"]
mime_types: []
platforms: []
developers: ["Extensis Inc."]
first_released: "?1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Portfolio catalog"
  pronom: []
  wikidata: ["Q133789864"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# Portfolio catalog

Extensis Portfolio (previously named Fetch, Aldus Fetch, Adobe Fetch, Extensis Fetch) is a line of software for managing and browsing "digital assets" (images, videos, etc.). Its catalog format presumably stores metadata, including image thumbnails.

Fetch/Portfolio was originally for Macintosh. Later (as of v3?), a Windows version was developed.

There are many versions and editions of Portfolio, released over 30+ years. This article probably doesn't cover all versions.

## How to recognise it

More research needed.

.fdb files, at least from a certain era, appear to start with a 128-byte header. The header has some byte patterns that might be useful for identification, but no obvious signatures. Hex bytes `47 02 44 02` might always appear at offset 48. The first two bytes of the file are observed to be either `ff ff` or `ff 7f`, as part of a pointer that may point to the last byte of the file.

It's not certain that this FDB format is specific to Portfolio. It might be some general purpose database format.

## Versions and variants

| Name | Owner | Years |
|---|---|---|
| Fetch | Aldus | from 1992 |
| Fetch | Adobe | from 1994 |
| Fetch, then Portfolio | Extensis | from 1996 |

From the ArchiveTeam wiki. Fetch 1.5 used an older kind of file.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Aldus Fetch 1.0](https://www.macintoshrepository.org/1600-aldus-fetch), at Macintosh Repository
- [Aldus Fetch 1.0 (Cataloger)](https://www.macintoshrepository.org/38387-aldus-fetch-1-0-cataloger-), at Macintosh Repository
- [Adobe Fetch 1.2](https://www.macintoshrepository.org/1544-adobe-fetch-1-2), at Macintosh Repository
- [Extensis Fetch 1.5](https://www.macintoshrepository.org/638-extensis-fetch-1-5), at Macintosh Repository
- [Extensis Portfolio 3.0](https://www.macintoshrepository.org/16895-extensis-portfolio-3-0), at Macintosh Repository
- Extensis Portfolio 3.02 for Windows: [World Landmarks and Travel (PhotoDisc)](https://archive.org/details/Volume60PhotoDiscVolumesWorldLandmarksAndTravelPhotoDisc1998) → RESOURCES/SOFTWARE/Portfolio 3.0.2/Portfolio3.02US.exe
- [Extensis Portfolio 4.1](https://www.macintoshrepository.org/841-extensis-portfolio-4-1), at Macintosh Repository
- [Extensis Portfolio 5.0.2 Desktop](https://www.macintoshrepository.org/16896-extensis-portfolio-5-0-2-desktop), at Macintosh Repository

## Documentation

- [Aldus Fetch User Guide](https://archive.org/details/pkmm_Aldus_Fetch_User_Guide_OCR), scanned

### More links

- [Extensis Portfolio website](https://www.extensis.com/portfolio)
- [Mark Anderson's Portfolio™ FAQ](https://www.portfoliofaq.com/pfaq/index.html)
- [Adobe Fetch, at Fandom Adobe Wiki](https://adobe.fandom.com/wiki/Adobe_Fetch)
- [Aldus announces multimedia cataloging and retrieval software](https://archive.org/details/bub_gb_elEEAAAAMBAJ/page/n7/mode/1up) - InfoWorld article, 1992-07-13, p. 8

## Samples

- [Macworld Digital Image Library, Vol. 2](https://archive.org/details/DigitalImageLibraryVol2) → Data/Catalog/*.fdb
- [World Landmarks and Travel (PhotoDisc)](https://archive.org/details/Volume60PhotoDiscVolumesWorldLandmarksAndTravelPhotoDisc1998) → IMAGE SEARCH/-/IMAGE SEARCH.fdb
- [MacFormat MF52](https://archive.org/details/macformat52) → Demos/Extensis/Fetch™ 1.5/Sample Catalog (older format)

## Original software

- Extensis Portfolio 4.1 (1999); not stated; not stated
- [Extensis Portfolio 4.1](https://archive.org/details/portfolio_202611) (1999)
- [Extensis Portfolio 5.0](https://archive.org/details/eport-5) (2000)
- Extensis Portfolio 6.0 is on archive.org too

None of them was opened for this page.

## Related formats

None known.

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

Pre-made catalog files, along with a copy of Portfolio, are present on some CD-ROM collections of photos sold in the late 1990s.

### History

Fetch was developed by Doug Dawirs and Provident Software.

Fetch was acquired by Aldus in 1992.

Aldus was acquired by Adobe in 1994.

Extensis acquired Fetch from Adobe in 1996.

Extensis later renamed Fetch to Portfolio.

(...)

## Open questions and notes

- TrID's definition, built from 99 files, agrees with the wiki on the bytes `47 02 44 02` at offset 48.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Portfolio_catalog>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Portfolio_catalog), CC0
- <https://archive.org/details/portfolio_202611>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Portfolio catalog)
