---
id: async-professional-fax
name: "Async Professional Fax"
also_known_as: ["APF"]
kinds: ["fax or scanned page"]
extensions: ["apf"]
mime_types: []
platforms: ["Windows"]
developers: ["TurboPower"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Async Professional Fax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["asyncProfessionalFax"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Async Professional Fax

Async Professional Fax format (APF) is a fax image format associated with the Async Professional open source communications software (also known as Async Pro, AsyncPro, APRO).

## How to recognise it

APF files begin with signature bytes `41 50 46 31 30 1a` (`"APF10" 0x1a`).

Names other tools give it: `Async Professional Fax`.

## Versions and variants

One version is known, with `10` in its signature.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: fax pages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Async Professional](http://tpapro.sourceforge.net/)
- Reportedly supported by MightyFax, Fax2000, and Snappy Fax.
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [The APF file](https://web.archive.org/web/2010/http://www.turbocontrol.com/FAQ/faxfaq.htm), archived copy: the headers as Pascal records
- [wuimg: `fax.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c), a reader
- [Async Professional 4 Reference Guide](https://tpapro.sourceforge.net/docs/APRO_ReferenceGuide.pdf), Ch. 15, "Document Conversion" section

### More links

- [Async Professional website](http://tpapro.sourceforge.net/)

## Samples

- <http://sourceforge.net/p/tpapro/code/HEAD/tree/trunc/examples/> → APROLOGO.APF
- [dexvert samples: asyncProfessionalFax](https://sembiance.com/fileFormatSamples/image/asyncProfessionalFax/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the archived description and wuimg's source. Numbers are little-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 6 | `APF10` and `1A` |
| 6 | 4 | date and time in the DOS form |
| 10 | 21 | name of the sending station, with its length first |
| 32 | 2 | number of pages |
| 34 | 4 | offset of the first page |

The header has 64 bytes. Each page has a 16-byte header with the length of its data (4 bytes) and flags (2 bytes) for width, resolution and the form of the lines. The data is a black and white picture in Group 3 fax coding.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Async_Professional_Fax), CC0
- [wuimg: `src/lib/fax.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c)
- [The APF file](https://web.archive.org/web/2010/http://www.turbocontrol.com/FAQ/faxfaq.htm), archived copy
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Async Professional Fax`
