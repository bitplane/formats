---
id: waltop-digital-ink-top
name: "WALTOP Digital Ink Pad page"
also_known_as: ["TOP"]
kinds: ["vector"]
extensions: ["top"]
mime_types: []
platforms: ["Windows"]
developers: ["WALTOP"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# WALTOP Digital Ink Pad page

Handwriting from a pad that records an ordinary pen on paper: the Digital Ink Pad of WALTOP, also sold as Tevion or Medion MD85276. The pad stores each page as a file with the path of the pen. The maker's description isn't public; two free programs worked it out from files.

## How to recognise it

The first 32 bytes are the same in every known file. They begin with the text `WALTOP`, then 01 00 00 00 20 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TopScribe | turns pages into SVG; public source |
| inkpad | shows and exports pages; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TopScribe's reader](https://sourceforge.net/p/topscribe/code/14/tree/trunk/TopScribe/source/net/sf/topscribe/TopParser.java): head and records; from 2007 to 2009.
- [inkpad's reader](https://github.com/maleadt/inkpad/blob/ba3efc0fca307f06eeb7e2bfc791d4332c785c4d/src/input.cpp): a second reader, made with help from an older tool, toptools.
- [TopScribe's page](https://topscribe.sourceforge.net/): which pads make these files.

## Samples

- [A test page of inkpad](https://github.com/maleadt/inkpad/blob/ba3efc0fca307f06eeb7e2bfc791d4332c785c4d/tests/drawing.top).

## Original software

None found. In December 2026 archive.org was searched for "Waltop". The download page of the maker's site, waltop.com, is in the web archive (2012) without its content.

## Related formats

- [MyScript Notes page](../m/myscript-notes.md), the form of the program sold with the pad.
- [ACECAD DigiMemo page](../a/acecad-digimemo-dhw.md), the same idea from another maker.
- [Ink Markup Language (InkML)](../i/inkml.md) and [Ink Serialized Format (ISF)](../i/ink-serialized-format.md) also hold pen strokes

## Technical specification

**Head, 32 bytes.** `WALTOP`, 01 00 00 00 20 00 FF FF F8 2A 3A 20 00 02, then 12 zero bytes. The meaning isn't known. TopScribe refuses files with other values.

**Records, 6 bytes each, up to the end of the file:**

| Byte | Meaning |
| --- | --- |
| 0 | state of the pen: 07 or 87 down, 00 lifted |
| 1–2 | y, low byte first |
| 3–4 | x, low byte first |
| 5 | not known; perhaps pressure or speed |

Join the points with straight lines while the pen is down. A record with state 00 ends the stroke. TopScribe's author guesses that 87 means more pressure than 07.

y counts from the bottom of the page. inkpad takes the page as 8,800 by 12,000 steps and turns y over with 12,000; TopScribe uses 11,000. The step is thought to be a thousandth of an inch.

## Open questions and notes

- The two readers differ in the height of the page, so a page is shifted by 1,000 steps in one of them.

## Sources

- Date: the year in TopScribe's source; the pad may be older.
- [TopScribe's reader](https://sourceforge.net/p/topscribe/code/14/tree/trunk/TopScribe/source/net/sf/topscribe/TopParser.java)
- [inkpad's reader](https://github.com/maleadt/inkpad/blob/ba3efc0fca307f06eeb7e2bfc791d4332c785c4d/src/input.cpp)
- [TopScribe's page](https://topscribe.sourceforge.net/)
