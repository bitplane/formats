---
id: pki-imgfun
name: "PKI (ImgFun)"
also_known_as: []
kinds: ["raster"]
extensions: ["pki"]
mime_types: []
platforms: ["DOS"]
developers: ["Chin-Chi Hsu, Speedy Software"]
first_released: "1993"
date_basis: "sourced; 1993-04-17"
registry_ids:
  just_solve: "PKI (ImgFun)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering", "documentation"]
---

# PKI (ImgFun)

PKI (packed image) is a raster graphics format. It is at least loosely associated with ImgFun, an image processing and conversion utility for DOS. The format and utility were developed by Chin-Chi Hsu and Speedy Software.

PKI format was new in ImgFun v1.01b (1993-04-17).

## How to recognise it

PKI files start with ASCII "`PKI100`" (TrID, from 2 files).

## Versions and variants

Only one form is known. It came with ImgFun 1.01b; versions 0.99 and 1.00 don't have it.

## What opens it

ImgFun itself, from version 1.01 on. No other reader was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImgFun v1.01](http://cd.textfiles.com/svgold/CDR15/IFSE101.ZIP) (1993-06-12)

The following items are listed here for reference, but don't support PKI format.
- [ImgFun v0.99](http://cd.textfiles.com/simtel/simtel9211/msdos/graphics/ifse099.zip) (1992-09-15)
- [ImgFun v1.00](http://cd.textfiles.com/simtel/simtel20/MSDOS/GRAPHICS/IFSE100.ZIP) (1992-12-04)

## Documentation

No description of the layout was found.

- The [manual of ImgFun 1.00](https://archive.org/details/graphgallry) (`graphgallry.zip` → `graphgallry/UTILS/IFSE100/IMGFUN.TXT`) lists the formats of that version. PKI is not among them yet.

## Samples

None recorded yet.

## Original software

- [ImgFun 1.01](http://cd.textfiles.com/svgold/CDR15/IFSE101.ZIP) (June 1993), shareware for DOS, a 286 and a VGA card
- [Pegasus Grafik 2](https://archive.org/details/pegasus_grafik_2) → `PROGRAMM/DOS_GRAF/IFSE10.ZIP`, 130,874 bytes, dated 12 June 1993 like version 1.01; the version inside was not checked

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 858](https://github.com/Hawkynt/PNGCrushCS/issues/858)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PKI_(ImgFun)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PKI_(ImgFun)), CC0
- [TrID definition: PKI/ImgFun bitmap](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bitmap-pki.trid.xml)
- [Graphics Gallery disc](https://archive.org/details/graphgallry): `IMGFUN.TXT` and `README.TXT` of ImgFun 1.00
