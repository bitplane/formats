---
id: kriscard-com
name: "KrisCard COM"
also_known_as: ["KrisCards"]
kinds: ["raster"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: ["Duckbill Group"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["krisCard"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "reverse engineering", "documentation"]
---

# KrisCard COM

A greeting card that is also a DOS program: running the `.com` file shows the card. Cards were made with KrisCards, by Duckbill Group LLC.

## How to recognise it

By the program code at the start of the file. TrID has patterns for cards made with KrisCards Jr 1.2 and KrisCards 2.0. It also knows a card or template file, `.krs`, which begins `4B 43 80 02 5E 01 00 00 FF FF`.

Names other tools give it: `16bit COM self displaying KrisCard`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| KrisCards Jr 1.2 | not found | Starts `B8 00 1A CD 10` | [TrID](https://mark0.net/soft-trid-deflist.html) |
| KrisCards 2.0 | not found | Different code: `B8`, then `01 BB` at offset 2 | [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

No reader for the picture was found. dexvert runs the card in a DOS emulator and takes a screenshot.

## Documentation

None found.

## Samples

- [dexvert samples: krisCard](https://sembiance.com/fileFormatSamples/image/krisCard/)

## Original software

KrisCards itself was not found; archive.org has nothing under that name. Each card shows itself when run in DOS.

## Related formats

- [KrisCards card or template](../k/kriscards-card.md): the card before it is made into a program

## Technical specification

Not known. The picture data is inside the program file.

## Open questions and notes

- Looked in TrID, dexvert and the archive.org search.

## Sources

- Date: no source
- [dexvert: `src/format/image/krisCard.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/krisCard.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
