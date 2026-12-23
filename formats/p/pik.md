---
id: pik
name: "PIK"
also_known_as: []
kinds: ["raster"]
extensions: ["pik"]
mime_types: []
platforms: []
developers: ["Jyrki Alakuijala, Google"]
first_released: "2017 (draft)"
date_basis: "sourced"
registry_ids:
  just_solve: "PIK"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# PIK

PIK is a raster image file format developed by Google. As of 2019-10, it is a work in progress. The project's source code was made public in 2017-07.

It supports lossy and lossless compression. Among its design goals are to work well with photographic images, and with the internet.

[JPEG XL](../j/jpeg-xl.md) is reportedly based in part on PIK. It's unclear whether development of PIK has been discontinued in favor of JPEG XL.

## How to recognise it

PIK files begin with signature bytes `d7 4c 4d 0a`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| google/pik | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Source code at GitHub](https://github.com/google/pik/)

## Documentation

### More links

- New coverage: [9to5Google](https://9to5google.com/2017/07/24/google-is-working-on-a-new-lossy-image-format-for-the-web-called-pik/) · [Neowin](https://www.neowin.net/news/google-appears-to-be-working-on-pik-a-new-lossy-image-format) · [CNX Software](https://www.cnx-software.com/2019/05/24/google-pik-image-format-better-jpeg-png/)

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

- Date: <http://fileformats.archiveteam.org/wiki/PIK>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIK), CC0
- <https://github.com/google/pik>
