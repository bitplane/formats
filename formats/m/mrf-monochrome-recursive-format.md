---
id: mrf-monochrome-recursive-format
name: "MRF (Monochrome Recursive Format)"
also_known_as: []
kinds: ["raster"]
extensions: ["mrf"]
mime_types: []
platforms: []
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "MRF (Monochrome Recursive Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["monochromeRecursiveFormat"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# MRF (Monochrome Recursive Format)

MRF (Monochrome Recursive Format) is a bi-level raster image file format developed by Russell Marks.

MRF images are always compressed. The compression scheme is somewhat unusual, and involves recursively subdividing tiles until each is a single color.

## How to recognise it

Files begin with a 4-byte ASCII signature: "`MRF1`".

Names other tools give it: `Monochrome Recursive Format`, `Mrf :mrf:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm mrftopbm | decodes the picture |
| mrftopbm | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pbmtomrf, mrftopbm
- [pbmtomrf-1.0.tar.gz](ftp://ibiblio.org/pub/linux/apps/graphics/convert/pbmtomrf-1.0.tar.gz)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [MRF format](http://netpbm.sourceforge.net/doc/mrf.html)

## Samples

- [dexvert samples: monochromeRecursiveFormat](https://sembiance.com/fileFormatSamples/image/monochromeRecursiveFormat/)

## Original software

None recorded yet.

## Related formats

- [PRF (Polychrome Recursive Format)](../p/prf-polychrome-recursive-format.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Some sources say that the MR in MRF stands for Marks Russel (i.e., the developer's name backwards and misspelled), but the pbmtomrf-1.0 distribution makes it clear that it stands for Mono Recursive or Monochrome Recursive.

### Format

Files have a 13-byte header, followed by the compressed image data.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MRF_(Monochrome_Recursive_Format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MRF_(Monochrome_Recursive_Format)), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/monochromeRecursiveFormat.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/monochromeRecursiveFormat.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 267
