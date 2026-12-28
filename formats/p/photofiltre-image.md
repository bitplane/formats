---
id: photofiltre-image
name: "PhotoFiltre image (PFI)"
also_known_as: []
kinds: ["raster"]
extensions: ["pfi"]
mime_types: []
platforms: ["Windows"]
developers: ["Antonio Da Cruz"]
first_released: "2005"
date_basis: "sourced; April 2005, new in PhotoFiltre Studio 7.0.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["photoFiltreImageBitmap"]
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# PhotoFiltre image (PFI)

The layered picture file of PhotoFiltre Studio and of today's PhotoFiltre, a paint program for Windows by Antonio Da Cruz.

## How to recognise it

Begins with the text `PhotoFiltre Image`. The word `Thumbnail` follows at offset 298 (TrID, from 8 files).

## Versions and variants

From the maker's list of changes in PhotoFiltre Studio:

| Version | Date | What changed |
|---|---|---|
| 7.0.0 | April 2005 | the format is new |
| 7.1.0 | September 2005 | "some changes in the format", not explained |
| 7.3.0 | January 2006 | comments can be shown and edited |
| 7.3.2 | April 2006 | the layers are also kept merged into one picture, for other programs |
| 8.0.0 | September 2006 | LZ77 compression, which can be switched off |

There is a version field in the header, but its values are not described.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Loader source by Antonio Da Cruz (PhotoFiltre's author) | partial: reads the header, thumbnail and bottom layer of uncompressed files only; no licence stated |
| XnView | partial: uncompressed files only, by its author's own statement |
| PhotoFiltre 11, PhotoFiltre Studio X (Windows, closed) | the original programs, still offered |
| Konvertor (Windows, closed) | reads it, by [its own list](https://www.logipole.com/formats-g-en.htm) |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [Loader source by PhotoFiltre's author](http://web.archive.org/web/20070506174111/http://www.photofiltre-studio.com/forum/viewtopic.php?t=4045), forum post, archived
- [Enregistrer une image](https://www.photofiltre-studio.com/doc/enregistrer.htm), the user's guide on saving, in French: what the format keeps
- [History of PhotoFiltre Studio](https://www.photofiltre-studio.com/evols-en.htm)

## Samples

- `test_img_pfi.zip` (5 KB), four small test files, is attached to [a post on the XnView forum](https://newsgroup.xnview.com/viewtopic.php?p=209258)

## Original software

- [PhotoFiltre 11.7.0 and PhotoFiltre Studio X 10.14.2](https://www.photofiltre-studio.com/download-en.htm) on the maker's site, both free to try for 30 days; [PhotoFiltre 7](https://www.photofiltre-studio.com/pf7-en.htm), free, with layers
- [PhotoFiltre Studio 9.0](https://archive.org/details/PhotoFiltreStudio_6CdE1F)
- [PhotoFiltre of July 2004](https://archive.org/details/tucows_361834_PhotoFiltre), before the format. The free PhotoFiltre opens compressed PFI files since 6.2.6 (October 2006)

None of them was opened for this page. The programs can save the picture in other formats.

## Related formats

- [PhotoFiltre path](../p/photofiltre-path.md): paths saved by PhotoFiltre Studio X

## Technical specification

The header holds the signature, version, size, resolution, a 256-byte comment and the number of colours. A thumbnail and the bottom layer follow. The compression and the other layers have not been described.

## Open questions and notes

- the live PhotoFiltre forum shows a bot check, so only the Internet Archive's copy was read

## Sources

- Date, versions: [History of PhotoFiltre Studio](https://www.photofiltre-studio.com/evols-en.htm)
- <https://www.photofiltre-studio.com/doc/enregistrer.htm>
- <https://www.photofiltre-studio.com/download-en.htm>
- <http://web.archive.org/web/20070506174111/http://www.photofiltre-studio.com/forum/viewtopic.php?t=4045>
- <https://newsgroup.xnview.com/viewtopic.php?p=209258>
- <https://newsgroup.xnview.com/viewtopic.php?p=29707>
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PhotoFiltre Image bitmap)
