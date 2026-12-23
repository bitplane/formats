---
id: mgr-bitmap
name: "MGR bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["mgr"]
mime_types: []
platforms: []
developers: []
first_released: "~1984"
date_basis: "sourced"
registry_ids:
  just_solve: "MGR bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mgr"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# MGR bitmap

MGR bitmap is an image file format associated with the ManaGeR (or MGR) windowing system.

## How to recognise it

The MGR software does not appear to use any filename extension for this format, but some third-party software uses .mgr.

Files begin with a two-byte ASCII signature:

| Signature | Format |
|---|---|
| "yz" | modern format, 8-bit aligned |
| "yx" | modern format, squeezed |
| "xz" | old format, 1-bit, 32-bit aligned |
| "zz" | old format, 1-bit, 16-bit aligned |
| "zy" | old format, 8-bit, 16-bit aligned |
| "xy" | same as "zy"? |

Names other tools give it: `MGR bitmap`, `MGR bitmap :mgr:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm mgrtopbm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): mgrtopbm, pbmtomgr
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [MGR source code](ftp://sunsite.unc.edu/pub/linux/apps/MGR/mgrsrc-0.69.tgz)

## Documentation

- [MGR source code](ftp://sunsite.unc.edu/pub/linux/apps/MGR/mgrsrc-0.69.tgz) → src/libbitblit/bitmap/bitmap.5

### More links

- [ManaGeR](https://en.wikipedia.org/wiki/ManaGeR)

## Samples

- <ftp://sunsite.unc.edu/pub/linux/apps/MGR/mgrusr-0.69.tgz> → icons/*
- [dexvert samples: mgr](https://sembiance.com/fileFormatSamples/image/mgr/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

"Old format" files have a 6-byte header, and "modern format" files have an 8-byte header.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MGR_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MGR_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 259
