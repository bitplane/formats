---
id: phigs-archive
name: "PHIGS archive"
also_known_as: ["ISO/IEC 9592-2"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: []
developers: ["ISO", "Sun Microsystems"]
first_released: "1988"
date_basis: "sourced; the year of the standard"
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

# PHIGS archive

A file of 3D models for PHIGS, a graphics standard of the late 1980s for drawing in three dimensions. It stores "structures", the building blocks from which a PHIGS program puts a scene together.

## How to recognise it

Two forms are known. In the binary form of the X Consortium's sample program, the first two bytes are the code `10 10`, "begin archive file". The text form of the standard starts with a BEGIN ARCHIVE FILE element; how it is spelled was not found.

## Versions and variants

| Form | Where it is defined |
|---|---|
| standard archive file | ISO/IEC 9592-2 |
| clear text | ISO/IEC 9592-3 (1989, second edition 1997) |
| binary, of the PEX sample implementation | its [source](https://xorg.freedesktop.org/archive/unsupported/lib/PHIGS/include/ar.h), by Sun Microsystems and the X Consortium |

Whether the binary form is the same as the one in the standard, or as the one of Sun's product SunPHIGS, was not found.

## What opens it

| Program | What it does |
|---|---|
| [PEX-SI PHIGS library](https://xorg.freedesktop.org/archive/unsupported/lib/PHIGS/archive/) (open source, C, no longer looked after) | reads and writes the binary form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ar.h](https://xorg.freedesktop.org/archive/unsupported/lib/PHIGS/include/ar.h) and [ar_ops.c](https://xorg.freedesktop.org/archive/unsupported/lib/PHIGS/archive/ar_ops.c): the binary layout in source code
- [ISO/IEC 9592-3:1989](https://cdn.standards.iteh.ai/samples/17363/0a252760f8464a78921b5fc8021f25c6/ISO-IEC-9592-3-1989.pdf): the first pages of the text form

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [GKS metafile](../g/gks-metafile.md): from the 2D standard before it

## Technical specification

The binary form is a row of elements. Each starts with a 16-bit code:

| Code | Element | What follows |
|---|---|---|
| `1010` | begin archive file | length of the name (8 bits), a filler byte, the name |
| `1111` | descriptor | binary format (8 bits), version of PHIGS, version of the file, length of a text, the text |
| `1616` | index | entries used and free, position of the next index, length; then for each entry its type, size, position in the file, structure number and number of elements |
| `1212` | begin structure | structure number, number of elements, length, the elements |
| `1313` | end structure | – |
| `1515` | free space | length |
| `1414` | end of archive | – |

The descriptor says which byte order and which kind of floating-point numbers the file uses, because each machine writes its own.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PHIGS> (the standard is from 1988)
- <https://xorg.freedesktop.org/archive/unsupported/lib/PHIGS/include/ar.h>
- <https://xorg.freedesktop.org/archive/unsupported/lib/PHIGS/archive/ar_ops.c>
- <https://cdn.standards.iteh.ai/samples/17363/0a252760f8464a78921b5fc8021f25c6/ISO-IEC-9592-3-1989.pdf>
