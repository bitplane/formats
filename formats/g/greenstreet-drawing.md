---
id: greenstreet-drawing
name: "Greenstreet drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["art"]
mime_types: []
platforms: ["Windows"]
developers: ["GST Technology", "Greenstreet Software"]
first_released: "~1994"
date_basis: "estimate, with a sourced limit of <=2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["greenstreetDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Greenstreet drawing

The drawing format of the later programs of GST and Greenstreet Software, such as Draw 3 and DesignWorks. It is the second kind of [GST ART](../g/gst-art.md).

## How to recognise it

Extension `.art`. Files are Microsoft compound files, which begin with `D0 CF 11 E0`.

Names other tools give it: `Greenstreet Art drawing`.

## Versions and variants

PRONOM calls it GST Art File 2: [fmt/1878](https://pronom.nationalarchives.gov.uk/fmt/1878).

## What opens it

No open reader for the full picture was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| dexvert | identifies only |

## Documentation

None found yet.

## Samples

- [dexvert samples: greenstreetDrawing](https://sembiance.com/fileFormatSamples/image/greenstreetDrawing/)
- "only a handful of unique files", embedded in compound files

## Original software

- [Draw 3](https://archive.org/details/draw-3-greenstreet-2001) (2001), Windows, archive.org

## Related formats

- [GST ART](../g/gst-art.md): the same family

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/details/draw-3-greenstreet-2001>
- [dexvert: `src/format/image/greenstreetDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/greenstreetDrawing.js)
- <https://pronom.nationalarchives.gov.uk/fmt/1878>
- <https://archive.org/details/draw-3-greenstreet-2001>
- [PRONOM: GST Art File 2](https://pronom.nationalarchives.gov.uk/fmt/1878)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Greenstreet Art drawing)
