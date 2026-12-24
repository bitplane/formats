---
id: condensed-embroidery-cnd
name: "Condensed embroidery CND (Melco)"
also_known_as: ["Melco CND"]
kinds: ["vector"]
extensions: ["cnd"]
mime_types: []
platforms: []
developers: ["Melco"]
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["condensedEmbroidery"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Condensed embroidery CND (Melco)

Designs from the embroidery software of Melco. A file keeps the outlines and the settings for the stitches, not the stitches themselves.

## How to recognise it

The files start `87 09 00 00 81 00 00 00 00`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Wilcom EmbroideryStudio (commercial, current) | needs a closed or Windows-only part: makes the stitches anew from the outlines |
| dexvert | identifies only |

## Documentation

- [Wilcom: reading Melco CND files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Production/convert/convert-7.htm), what the files hold and leave out

## Samples

None that can be linked. The makers of dexvert know of 20 files on DiscMaster.

## Original software

None found. Wilcom EmbroideryStudio, a program by another maker, reads the files.

## Related formats

- [Great Notions GNC](../g/great-notions-gnc-embroidery.md): another condensed format, which Melco's program reads
- [Melco EXP](../m/melco-exp-embroidery.md): Melco's file with every stitch written out

## Technical specification

Not written yet.

## Open questions and notes

- The files have no thread colours, by Wilcom's account.

## Sources

- Date: no source
- [Wilcom: reading Melco CND files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Production/convert/convert-7.htm)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [dexvert: `src/format/image/condensedEmbroidery.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/condensedEmbroidery.js)
