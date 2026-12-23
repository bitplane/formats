---
id: miaf
name: "MIAF"
also_known_as: ["Multi-Image Application Format"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["ISO/IEC (MPEG)"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: "MIAF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# MIAF

A stricter version of [HEIF](../h/heif.md), made so that pictures from one program open in another. It is Part 22 of the MPEG-A standards, ISO/IEC 23000-22. [AVIF](../a/avif.md) follows its rules.

## How to recognise it

It looks like any HEIF file. MIAF has names of its own ("brands") for the list at the start of the file.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ISO/IEC 23000-22:2019 | 2019 | First edition | https://fileformats.archiveteam.org/wiki/MIAF |

Whether there are later editions was not checked, because iso.org does not allow automatic visits.

## What opens it

Programs that read HEIF or AVIF read MIAF files. ImageMagick, for example, treats them as HEIF. Nothing was found that checks the extra rules.

## Documentation

- [ISO/IEC 23000-22:2019](https://www.iso.org/standard/74417.html): the standard; it has to be bought
- [Library of Congress: HEIF](https://www.loc.gov/preservation/digital/formats/fdd/fdd000525.shtml): describes MIAF as a kind of HEIF
- [AVIF specification](https://aomediacodec.github.io/av1-avif/): shows how a format builds on MIAF

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [HEIF](../h/heif.md): the wider format
- [AVIF](../a/avif.md): requires that its pictures follow MIAF
- InstallAware's `.miaf` files are something else

## Technical specification

MIAF adds limits to HEIF: which kinds of HEVC and AVC pictures are allowed, which facts must be stored with them, how transparency is kept, and how the format may be extended.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIAF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIAF), CC0
- <https://www.loc.gov/preservation/digital/formats/fdd/fdd000525.shtml>
- <https://aomediacodec.github.io/av1-avif/>
- <https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format>
