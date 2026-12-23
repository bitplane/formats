---
id: gimp-pattern
name: "GIMP Pattern"
also_known_as: []
kinds: ["raster"]
extensions: ["pat"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1996"
registry_ids:
  just_solve: "GIMP Pattern"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gimpPattern"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# GIMP Pattern

GIMP Pattern is a format used by the [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) image editor to store a pattern. It is effectively a raster image format.

## How to recognise it

The ASCII characters "`GPAT`" appear at offset 20.

Names other tools give it: `GIMP Pattern`, `GIMP pattern data`, `Gimp Pattern :gpat:`, `image/x-gimp-pat`, `Format: Gimp Pattern`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [dexvert samples: gimpPattern](https://sembiance.com/fileFormatSamples/image/gimpPattern/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/GIMP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIMP_Pattern), CC0
- [dexvert: `src/format/image/gimpPattern.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gimpPattern.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 177
