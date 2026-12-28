---
id: syngene-gel-document-sgd
name: "SynGene Gel document (SGD)"
also_known_as: ["GeneSnap Image"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["sgd"]
mime_types: []
platforms: ["Windows"]
developers: ["Synoptics"]
first_released: "<=2003"
date_basis: "sourced limit: the BioImaging Systems manual, copyright 2003, shows `.sgd` files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# SynGene Gel document (SGD)

Pictures of gels and blots from laboratories. GeneSnap takes them with a camera in a dark box, and GeneTools analyses them. Both belong to Syngene, a division of Synoptics. The maker calls the format secure: it is meant to show that the data were not changed.

## How to recognise it

The extension is `.sgd`. The first bytes are not known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GeneSnap (closed) | takes the picture and saves it |
| GeneTools (closed) | opens the file for analysis |

## Documentation

- [GeneTools manual](https://archive.org/details/manualzilla-id-5822245) (2000 to 2008), Synoptics: a note on the file format
- [BioImaging Systems user manual](https://archive.org/details/manualzilla-id-5875907) (2003), Synoptics: GeneSnap and its files

## Samples

None recorded yet.

## Original software

- [GeneTools and GeneSys](https://www.synoptics.co.uk/syngene/support/software/): the maker's page with the latest updates of both programs. GeneSys is today's program for taking the pictures. No copy of GeneSnap was found.

They were not opened for this page.

## Related formats

None known.

## Technical specification

No description of the bytes was found. When GeneTools loads a TIFF or BMP picture, it copies the original into an `.sgd` file. Later changes to the original then have no effect on the copy.

## Open questions and notes

None recorded yet.

## Sources

- [GeneTools manual](https://archive.org/details/manualzilla-id-5822245)
- [BioImaging Systems user manual](https://archive.org/details/manualzilla-id-5875907)
