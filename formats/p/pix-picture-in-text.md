---
id: pix-picture-in-text
name: "PIX (PIcture in teXt)"
also_known_as: []
kinds: ["text or character art"]
extensions: ["pix"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PIX (PIcture in teXt)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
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

- PIX 0.22; DOS; full program
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

PIX v0.22 says that its "second generation" format is incompatible with that used by previous versions of the software.

PIX v0.22 format is a raw bitmap format, 160×140 pixels, organized as 20 strips of 8×140 pixels. The file size is 2800 bytes.

## Open questions and notes

- Other work: PNGCrushCS open issue #1024 (PIX (PIcture in teXt))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIX_(PIcture_in_teXt)), CC0
