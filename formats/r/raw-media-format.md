---
id: raw-media-format
name: "Raw Media Format (RMF, Canon C300)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["rmf"]
mime_types: []
platforms: []
developers: []
first_released: "~2012"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "documentation", "specification", "samples"]
---

# Raw Media Format (RMF, Canon C300)

Raw video pictures that ImageMagick calls "Raw Media Format", with the extension `.rmf`. They may come from Canon's film camera EOS C300, but no source was found for that.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, by handing the file to its reader for camera raw files (LibRaw) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not known.

## Open questions and notes

- [Wikipedia's page on the EOS C300](https://en.wikipedia.org/wiki/Canon_EOS_C300) does not mention `.rmf` or a raw format. The camera was announced on 3 November 2011.
- LibRaw's lists of file types and cameras do not mention `.rmf`.

## Sources

- Date: no source
- [ImageMagick: `coders/dng.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dng.c)
- <https://en.wikipedia.org/wiki/Canon_EOS_C300>
