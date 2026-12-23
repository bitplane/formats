---
id: plane-minimizing-bitmap
name: "Plane Minimizing Bitmap (PMBC)"
also_known_as: []
kinds: ["raster"]
extensions: ["pmbc"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt Systems"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["planeMinimizingBitmap"]
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Plane Minimizing Bitmap (PMBC)

A lossless format for 24-bit pictures by Black Belt Systems, made for their Amiga programs Imagemaster and Image Professional.

## How to recognise it

Begins `PMBC` (TrID, from 3 files).

## Versions and variants

The maker said in 1991 that the format could still change without notice. No versions are recorded.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Imagemaster, Image Professional (closed, Amiga) | load and save, with a module by the maker |

## Documentation

- [AmigaOS wiki: PMBC IFF High-color Image Format](https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format): an announcement by the maker, with no layout

## Samples

- TrID's definition was made from 3 files

## Original software

- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), the full program on seven disk images, from Aminet. Black Belt Systems made it free to use and pass on. The PMBC module is on them: `rdpmbc` reads, `wrpmbc` writes, and the ARexx script `pmbc.rexx` (Ben Williams, revision 1.06, 27 February 1993) runs them from the program. They are inside `piarc.lzh`, which is cut in two: join `piarc.lzh.parta` from disk 6 and `piarc.lzh.partb` from disk 7
- [More modules for it](https://aminet.net/package/gfx/edit/ImageMaster_Modules), by others, on the same terms

## Related formats

- [ILBM](../i/ilbm.md): the 24-bit kind is what the maker compared it with

## Technical specification

Not published. In December 1991 the maker called it proprietary, and not yet final. The announcement says:

- The packing loses nothing. On average the files were about 16% smaller than 24-bit [ILBM](../i/ilbm.md), and at best 30 to 40 times smaller.
- It stores 24-bit colour, with 8 bits of alpha or a 1-bit mask.
- Areas of grey, or of one pure colour, pack better than the rest, so there are no separate kinds for such pictures.
- It was not inside an IFF file, though the title of the page says IFF.

## Open questions and notes

- `rdpmbc` and `wrpmbc` are small command-line programs of about 26 KB each. They pass the picture to and from Imagemaster through a pointer to a structure in memory (`-j`), so a test program could call them without the whole Imagemaster.
- The program's own list of modules calls the format "PMBC exact file".

## Sources

- Date: [AmigaOS wiki: PMBC](https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format), notice of 1 December 1991 says it is available now
- <https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Plane Minimizing Bitmap Compression bitmap)
- The module and its script: `piarc.lzh` on the disks of Imagemaster 1.60, looked at 2026-12-23
- Free release: [readme on Aminet](https://aminet.net/package/gfx/edit/ImageMaster), 2008
