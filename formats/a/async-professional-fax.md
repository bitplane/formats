---
id: async-professional-fax
name: "Async Professional Fax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["apf"]
mime_types: []
platforms: []
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Async Professional Fax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["asyncProfessionalFax"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Async Professional Fax

Async Professional Fax format (APF) is a fax image format associated with the Async Professional open source communications software (also known as Async Pro, AsyncPro, APRO).

## How to recognise it

APF files begin with signature bytes `41 50 46 31 30 1a` (`"APF10" 0x1a`).

Names other tools give it: `Async Professional Fax`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: fax pages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Async Professional](http://tpapro.sourceforge.net/)
- Reportedly supported by MightyFax, Fax2000, and Snappy Fax.
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [Some information about APF](http://www.turbocontrol.com/FAQ/faxfaq.htm#The%20APF%20file)
- [Async Professional 4 Reference Guide](http://tpapro.sourceforge.net/docs/APRO_ReferenceGuide.pdf), Ch. 15, "Document Conversion" section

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

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Async_Professional_Fax), CC0
- [wuimg: `src/lib/fax.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c)
