---
id: pax-pick-ax
name: "PAX (Pick Ax)"
also_known_as: []
kinds: ["raster"]
extensions: ["pax"]
mime_types: []
platforms: []
developers: []
first_released: "~1999"
date_basis: "sourced"
registry_ids:
  just_solve: "PAX (Pick Ax)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "samples"]
---

# PAX (Pick Ax)

PAX (secure Pick Ax file) is an image file format developed by Smaller Animals Software. PAX files are encrypted, and require a password to view.

## How to recognise it

PAX files begin with the ASCII string "`PAX`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: vendor's own software; measured against Smaller Animals' own PAXIO.dll; the password is needed, as intended; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: vendor's own software.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

If you know the password:
- [Pick Ax](https://web.archive.org/web/20130120054532/<http://www.smalleranimals.com/pickaxe.htm)> - image viewer/converter (2013 archive from archive.org)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [ImgSource](http://www.smalleranimals.com/isource.htm) (Windows binary library)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (?)
If not:
- [PickAx Password Finder](https://sites.google.com/site/csabyblog/home/pickaxpwfinder)
- [PAXCracker](http://www.sinfocol.org/2013/04/paxcracker-pick-ax-secure-image-browser-bruteforce-tool/)

## Documentation

- [Smaller Animals Software Free stuff](http://www.smalleranimals.com/index_free.htm) → [PAX format](https://docs.google.com/spreadsheet/pub?key=0AsPxtQl3c55idHR3NjVhWlV6VVRpQ2xLOERpNmR4VWc&output=html)

### More links

- [Smaller Animals Software](http://www.smalleranimals.com/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PAX_(Pick_Ax)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PAX_(Pick_Ax)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Pax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 315
