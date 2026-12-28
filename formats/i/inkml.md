---
id: inkml
name: "Ink Markup Language (InkML)"
also_known_as: ["InkML"]
kinds: ["vector"]
extensions: ["inkml", "ink"]
mime_types: ["application/inkml+xml"]
platforms: []
developers: ["W3C"]
first_released: "2011"
date_basis: "sourced: [the standard](https://www.w3.org/TR/InkML/), W3C Recommendation, 20 September 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "software that opens it"]
---

# Ink Markup Language (InkML)

An open standard for strokes made with a pen on a screen or tablet. It keeps the path of the pen and can keep its pressure, tilt and timing too.

## How to recognise it

XML with the root element `ink`.

## Versions and variants

- One version, of 2011.

## What opens it

| Program | What it does |
|---|---|
| No program was checked | see the documentation |

## Documentation

- [Ink Markup Language (InkML)](https://www.w3.org/TR/InkML/): the standard

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ink Serialized Format (ISF)](../i/ink-serialized-format.md) is the binary format of Microsoft for the same thing
- [Windows Journal (JNT, JTP)](../w/windows-journal.md) and [WALTOP Digital Ink Pad page](../w/waltop-digital-ink-top.md) also hold pen strokes

## Technical specification

- `<trace>` holds one stroke as a list of points.
- `<traceFormat>` tells which values each point has. Each one is a `<channel>`. There are channels for place, orientation, colour, width and time.

## Open questions and notes

None recorded yet.

## Sources

- [Ink Markup Language (InkML)](https://www.w3.org/TR/InkML/)
