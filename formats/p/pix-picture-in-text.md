---
id: pix-picture-in-text
name: "PIX (PIcture in teXt)"
also_known_as: []
kinds: ["text or character art"]
extensions: ["pix"]
mime_types: []
platforms: ["DOS"]
developers: ["Black Jec Soft"]
first_released: "<=1995"
date_basis: "sourced limit: the archive with version 0.22, 20 November 1995"
registry_ids:
  just_solve: "PIX (PIcture in teXt)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# PIX (PIcture in teXt)

PIX ("PIcture in teXt", or "PIcture_teXt") is DOS software by Black Jec Soft (contact: Eugeny Bushmanov), and its native raster graphics format. It displays an image in text mode, presumably by customizing character glyphs.

The software includes a utility named PCX2PIX (possibly also called MPIX), for converting from [PCX](../p/pcx.md) to PIX format.

## How to recognise it

No signature. Files of version 0.22 are always 2800 bytes long.

## Versions and variants

| Version | What changed |
|---|---|
| before 0.22 | an older form that 0.22 can't read; not described |
| 0.22 | the "second generation" form |

From the ArchiveTeam wiki.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PIX v0.22](https://www.sac.sk/download/graph/pix22.zip)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [PIX 0.22](https://www.sac.sk/download/graph/pix22.zip) (1995) for DOS, at the Slovak Antivirus Center. It was not opened for this page

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

PIX v0.22 says that its "second generation" format is incompatible with that used by previous versions of the software.

PIX v0.22 format is a raw bitmap format, 160×140 pixels, organized as 20 strips of 8×140 pixels. The file size is 2800 bytes.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1024](https://github.com/Hawkynt/PNGCrushCS/issues/1024)

## Sources

- Date: [list of files at SAC](https://www.sac.sk/files.php?d=5&l=P)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIX_(PIcture_in_teXt)), CC0
