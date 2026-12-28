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
opened_by: "library"
status: researched
needs: ["samples"]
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
| [InkMLjs](https://github.com/microsoft/InkMLjs/tree/b4f5de01955ced9fe79d43ddc4bb46cbbdd24885) (JavaScript, open) | draws the strokes in a web page |
| [Universal Ink Library](https://github.com/Wacom-Developer/universal-ink-library/tree/5deec06a4d87d116a74c3f0d52040a77033d40bc) (Python, open, by Wacom) | reads InkML and turns it into Wacom's own ink format |
| [pinkml](https://github.com/Coderik/pinkml/tree/2a6379050e3919fd8d503ada90a3f11c322894de) (Python, open) | reads only |
| [InkML Toolkit](https://inkmltk.sourceforge.net/) (open, by HP Labs India) | libraries, converters and viewers; version 0.5.0 is of July 2008, before the standard was final |

## Documentation

- [Ink Markup Language (InkML)](https://www.w3.org/TR/InkML/): the standard

## Samples

None recorded yet.

## Original software

None: this is a standard of the W3C, not the format of one program.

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
- [InkMLjs](https://github.com/microsoft/InkMLjs/tree/b4f5de01955ced9fe79d43ddc4bb46cbbdd24885)
- [Universal Ink Library](https://github.com/Wacom-Developer/universal-ink-library/tree/5deec06a4d87d116a74c3f0d52040a77033d40bc)
- [pinkml](https://github.com/Coderik/pinkml/tree/2a6379050e3919fd8d503ada90a3f11c322894de)
- [InkML Toolkit](https://inkmltk.sourceforge.net/)
