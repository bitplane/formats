---
id: photoshop-album-cache
name: "Adobe Photoshop Album thumbnail cache"
also_known_as: ["tn.4.cache"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["cache"]
mime_types: []
platforms: ["Windows"]
developers: ["Adobe"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering", "software that opens it"]
---

# Adobe Photoshop Album thumbnail cache

The small previews that Photoshop Album keeps of all pictures in a catalogue. They are JPEG pictures one after the other, so they can be found without knowing the index in front of them.

## How to recognise it

The name `tn.4.cache`, in a folder beside the catalogue (`My Catalog.psa`). No signature is known.

## Versions and variants

- Seen with version 3.0 and 3.2 of the program. Version 1 came out in February 2003, and 3.2.0 was the last one.

## What opens it

Only Photoshop Album itself. Programs that search a file for JPEG pictures can take them out.

## Documentation

- [Proprietary Embedded Data: Case Study of an Adobe Photoshop Album Cache File](https://paradigmsolutions.wordpress.com/wp-content/uploads/2009/12/carving-data-structures-from-files-case-study-adobe-photoshop-album.pdf) (PDF, 2009), a text on how to find data in unknown files

## Samples

None recorded yet.

## Original software

- [Photoshop Album 3.0 Starter Edition](https://archive.org/details/Adobe_PhotoshopAlbum-3), installer
- [Photoshop Album 2.0](https://archive.org/details/adobe-photoshop-album-v-2.0-90050716-2003), disc image with a manual. Whether this version has the cache isn't known.

None of them was opened for this page. The discs of version 2.0 have no catalogue on them.

## Related formats

- [JPEG](../j/jpeg.md)
- [Photoshop Thumbnail Cache](../p/photoshop-thumbnail-cache.md), of other programs by Adobe

## Technical specification

- The first part looks like a list of places in the file. It isn't described.
- The previews follow. Each begins with `FF D8 FF DB`, so without the usual JFIF part, and ends with `FF D9`. Behind it there can be bytes with 0.
- A new, empty cache is 257 KB long and nearly all 0. The file grows when it is full.
- A preview that was deleted in the program can stay in the file.
- The names and places of the pictures are in the catalogue `.psa`, a Microsoft Jet database (`Standard Jet DB` at 4).

## Open questions and notes

- How an entry of the catalogue points to its preview isn't known.
- This rests on one description. No reader was found in repositories or with a web search.

## Sources

- Date: the PDF is marked 2009
- [Wikipedia: Adobe Photoshop](https://en.wikipedia.org/wiki/Adobe_Photoshop_Album), the part on Photoshop Album
- [Proprietary Embedded Data: Case Study of an Adobe Photoshop Album Cache File](https://paradigmsolutions.wordpress.com/wp-content/uploads/2009/12/carving-data-structures-from-files-case-study-adobe-photoshop-album.pdf)
