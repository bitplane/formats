---
id: pocket-word-ink-pwi
name: "Pocket Word Ink note (PWI)"
also_known_as: ["InkWriter document", "Note Taker document"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["pwi"]
mime_types: []
platforms: ["Windows CE"]
developers: ["Microsoft"]
first_released: "<=2004"
date_basis: "sourced limit: [TrID's rule for .pwi](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pwi.trid.xml), made from 12 files, 21 September 2004"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/95"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Pocket Word Ink note (PWI)

Notes from handheld computers with Windows CE, typed or written with a pen. The pen strokes are kept as lines.

## How to recognise it

Starts with `7B 5C 70 77 69` (`{\pwi`). PRONOM and TrID (12 files) agree.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Note and word programs of Windows CE and Pocket PC (closed) | the original programs |
| [pwi_decode](https://github.com/aleko4embedded/pwi_decoder/tree/46fad6fa31e0bc371639755102ccecccde50b8bf) (Python, open) | takes out the text and draws the page as SVG |

## Documentation

- [pwi_decode, README](https://github.com/aleko4embedded/pwi_decoder/blob/46fad6fa31e0bc371639755102ccecccde50b8bf/README.md): short notes on the layout, worked out from files
- [Inkwriter/Notetaker Document](https://pronom.nationalarchives.gov.uk/x-fmt/95) at PRONOM
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-p.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Ink Serialized Format (ISF)](../i/ink-serialized-format.md): Microsoft's later format for pen strokes
- [Windows Journal (JNT, JTP)](../w/windows-journal.md): notes of Tablet PCs

## Technical specification

After the first bytes come binary records, low byte first. Text and handwriting follow each other as they stand on the page. Each written word is a record of its own with its strokes. A stroke has a start point and then small steps, 5 bits for each direction.

## Open questions and notes

- A list of endings has "Pocket PC handwritten note" with the ending `.ink`. No such file was found; the notes that were found are `.pwi`.

## Sources

- [pwi_decode, README](https://github.com/aleko4embedded/pwi_decoder/blob/46fad6fa31e0bc371639755102ccecccde50b8bf/README.md)
- [Inkwriter/Notetaker Document](https://pronom.nationalarchives.gov.uk/x-fmt/95)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-p.html)
