---
id: base64-inline-image
name: "Base64 inline image (data: URI)"
also_known_as: ["data URI", "data URL"]
kinds: ["document, catalogue or container"]
extensions: ["txt"]
mime_types: []
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["base64EncodedImage"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# Base64 inline image (data: URI)

An ordinary picture file written as text inside a web address, so that a page or a style sheet can contain it. It is a way to carry pictures and not a picture format of its own.

## How to recognise it

The text starts with `data:image/`, a type such as `png`, and `;base64,`.

## Versions and variants

There are no versions.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| dexvert | depth unclear |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 2397](https://www.rfc-editor.org/rfc/rfc2397), August 1998
- [Wikipedia: Data URI scheme](https://en.wikipedia.org/wiki/Data_URI_scheme)

## Samples

- [dexvert samples: base64EncodedImage](https://sembiance.com/fileFormatSamples/image/base64EncodedImage/)

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), [JPEG](../j/jpeg.md), [GIF](../g/gif.md): what is usually inside

## Technical specification

The parts are `data:`, a MIME type, `;base64`, a comma and the data. Base64 writes 3 bytes as 4 letters or digits, so the text is about 33% longer than the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Data_URI_scheme>
- [dexvert: `SUPPORTED.md`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md)
