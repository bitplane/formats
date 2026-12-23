---
id: photofiltre-image
name: "PhotoFiltre image (PFI)"
also_known_as: []
kinds: ["raster"]
extensions: ["pfi"]
mime_types: []
platforms: ["PhotoFiltre Studio, Windows"]
developers: ["Antonio Da Cruz"]
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["photoFiltreImageBitmap"]
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# PhotoFiltre image (PFI)

The layered picture file of PhotoFiltre Studio, a paint program for Windows by Antonio Da Cruz.

## How to recognise it

Begins with the text `PhotoFiltre Image`. The word `Thumbnail` follows at offset 298 (TrID, from 8 files).

## Versions and variants

There is a version field in the header, but the versions are not described. Files may be compressed or not.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Loader source by Antonio Da Cruz (PhotoFiltre's author) | partial: reads the header, thumbnail and bottom layer of uncompressed files only; no licence stated |
| XnView | partial: uncompressed files only, by its author's own statement |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [Loader source by PhotoFiltre's author](http://web.archive.org/web/20070506174111/http://www.photofiltre-studio.com/forum/viewtopic.php?t=4045), forum post, archived

## Samples

- four small test files are attached to a post on the XnView forum (test_img_pfi.zip); TrID's definition was made from 8 files

## Original software

- PhotoFiltre Studio, PhotoFiltre 6.2.6; Windows 32-bit; full program
- Where: PhotoFiltre Studio from its maker's site; the freeware PhotoFiltre opens compressed PFI since 6.2.6 (2006)
- Exports: other formats through Save As in the program itself
- Best starting point available: a program that writes it

## Related formats

None known.

## Technical specification

The header holds the signature, version, size, resolution, a 256-byte comment and the number of colours. A thumbnail and the bottom layer follow. The compression and the other layers have not been described.

## Open questions and notes

- the live PhotoFiltre forum shows a bot check, so only the Internet Archive's copy was read

## Sources

- Date: no source
- <http://web.archive.org/web/20070506174111/http://www.photofiltre-studio.com/forum/viewtopic.php?t=4045>
- <https://newsgroup.xnview.com/viewtopic.php?p=209258>
- <https://newsgroup.xnview.com/viewtopic.php?p=29707>
- <https://fileinfo.com/extension/pfi>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PhotoFiltre Image bitmap)
