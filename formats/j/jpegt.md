---
id: jpegt
name: "JPEGT"
also_known_as: []
kinds: ["raster"]
extensions: ["jpegt", "jpet", "jpgt"]
mime_types: []
platforms: []
developers: []
first_released: "2024"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEGT"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# JPEGT

JPEGT and JPEGT+ (JPEG Transparent or JPEG with Transparency) are image formats created by [myself](https://fileformats.archiveteam.org/wiki/User:MihaiPopa7). It's the successor of [Hemera Photo-Object](../h/hemera-photo-object.md).

It's just JPEG with transparency, a feature that didn't come out until earlier with [JNG](../j/jng.md) and [Hemera Photo-Object](../h/hemera-photo-object.md).

Likewise, it's being used for clip art, logos, photos, you name it.

## How to recognise it

#### JPEGT

The file starts with `JPGT%%` and then `0x31 0x41 0x59 0x26 0x53 0x58` which it's the first 12 [BCD](https://fileformats.archiveteam.org/wiki/BCD) encoded digits of pi.

Then the JPEG picture comes in, and the PNG mask comes in. A variation of this is mostly the same, but the PNG mask is deflated with Pako, in this case it starts with `CMPR`.

That variation is not longer used, and the current version is using the correct formats.

The idea was also used by [Hemera Photo-Object](../h/hemera-photo-object.md), but the signature is not the same, but how it works it's the same.

#### JPEGT+

The file starts with `JPGT%%` and then `0x58 0x53 0x26 0x59 0x41 0x31` which it's the first 12 [BCD](https://fileformats.archiveteam.org/wiki/BCD) encoded digits of pi, but each byte is in reversed order.

Then the JPEG picture comes in, and the JPEG mask comes in.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| JPEGT web viewer | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

It supports PNG files for encoding and JPEGT/JPEGT+ files for viewing and decoding back to PNG.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### JPEGT+

A new version called JPEGT+ uses JPEG for the mask, which reduces file sizes with somewhat minimal loss in mask quality.

JPEGT+ uses the same extensions as JPEGT, but the signature is a little different.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEGT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEGT), CC0
- <https://mpopa2048-source.github.io/jpegt-encoder>
