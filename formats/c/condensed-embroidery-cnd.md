---
id: condensed-embroidery-cnd
name: "Condensed embroidery CND (Melco)"
also_known_as: ["Melco CND"]
kinds: ["vector"]
extensions: ["cnd"]
mime_types: []
platforms: ["Windows"]
developers: ["Melco"]
first_released: "<=1999"
date_basis: "sourced limit: a manual of the maker"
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
- [EDS IV user guide](https://archive.org/details/manualzilla-id-5723596) by Melco (1999 and 2000): how `.cnd`, `.exp` (expanded) and `.ofm` (layout) files are saved, and that locks and trims are put in when the condensed file is made. The layout isn't described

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

- Date: [EDS IV user guide](https://archive.org/details/manualzilla-id-5723596) by Melco, November 1999 with changes of September 2000, as a limit. The format is older, since the guide calls it one of the existing ones
- [Wilcom: reading Melco CND files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Production/convert/convert-7.htm)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [dexvert: `src/format/image/condensedEmbroidery.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/condensedEmbroidery.js)
