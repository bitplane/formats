---
id: ink-serialized-format
name: "Ink Serialized Format (ISF)"
also_known_as: ["Microsoft ink"]
kinds: ["vector"]
extensions: ["isf"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# Ink Serialized Format (ISF)

Pen strokes from Microsoft's software for tablet computers, packed small. It is found as a file and inside other documents.

## How to recognise it

- There is no fixed mark. The first number is the version, 0 for version 1.0, and the second is the size of the rest.

## Versions and variants

- Version 1.0 is the only one in the specification.

## What opens it

| Program | What it does |
|---|---|
| [libisf-qt](https://github.com/blu-base/libisf-qt/tree/3177f23854aa0ae06f7765ecbc12fb76bd725dd2) (Qt, open) | reads and writes ISF; written from the specification |

## Documentation

- [Ink Serialized Format Specification](https://www.loc.gov/preservation/digital/formats/digformatspecs/InkSerializedFormat%28ISF%29Specification.pdf) (PDF, 50 pages): Microsoft's own text, kept by the Library of Congress
- [Wikipedia, Ink Serialized Format](https://en.wikipedia.org/wiki/Ink_Serialized_Format)

## Samples

None recorded yet.

## Original software

- [Tablet PC Platform SDK, beta of February 2002](https://archive.org/details/xp.tablet.pc.sdk.beta1refresh), Microsoft, for Windows
- [Tablet PC Platform SDK 1.5](https://archive.org/details/microsoft-tablet-pc-platform-sdk-1.5.3010-beta), beta of 2003
- [Windows XP Tablet PC Edition SDK 1.7](https://archive.org/details/microsoft-windows-xp-tablet-pc-edition-sdk-1.7-english), January 2006

None of them was opened for this page.

## Related formats

- [Ink Markup Language (InkML)](../i/inkml.md) is the open standard for the same thing
- [Windows Journal (JNT, JTP)](../w/windows-journal.md), [WALTOP Digital Ink Pad page](../w/waltop-digital-ink-top.md) and [Newton ink and polygon shape](../n/newton-ink-and-polygon.md) also hold pen strokes

## Technical specification

- Order: version, size, properties of the whole drawing, then the strokes.
- Whole numbers are cut into groups of 7 bits. The high bit of a byte means that more follow.
- Known properties have a tag. Other ones have a GUID, listed in a table.
- Tables hold the kinds of stroke, the units of the pen and the transforms, so that strokes can share them.
- The points are compressed. The specification gives the methods and a full grammar.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Ink Serialized Format Specification](https://www.loc.gov/preservation/digital/formats/digformatspecs/InkSerializedFormat%28ISF%29Specification.pdf)
- [Wikipedia, Ink Serialized Format](https://en.wikipedia.org/wiki/Ink_Serialized_Format)
- [libisf-qt](https://github.com/blu-base/libisf-qt/tree/3177f23854aa0ae06f7765ecbc12fb76bd725dd2)
