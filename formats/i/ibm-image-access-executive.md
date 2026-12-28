---
id: ibm-image-access-executive
name: "IBM Image Access eXecutive (IAX)"
also_known_as: ["IAX"]
kinds: ["raster"]
extensions: ["iax"]
mime_types: []
platforms: []
developers: ["IBM"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the manual, as the IBM Journal of Research and Development cites it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "platform", "samples", "original software"]
---

# IBM Image Access eXecutive (IAX)

A plain grey picture of IBM's program Image Access Executive, which researchers used on pictures of their experiments. The file has the grey values and nothing else, not even the size of the picture.

## How to recognise it

By the ending only. There is no signature. The length of the file is a multiple of the width, and the width is usually 512.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GBM, the Generalised Bitmap Module (OS/2, Windows and Linux, open source) | reads and writes; see [`gbmiax.c`](https://github.com/OS2World/APP-GRAPHICS-GBMV2/blob/ba020e738986437941cffabaf96e067b73d7a4dc/gbm/gbmiax.c) |
| WarPaint (OS/2) | reads the file, by the VOICE Newsletter of May 2001 |
| Konvertor (Windows, closed) | reads the file, by its own list |

No program was run for this page.

## Documentation

- [`gbmiax.c`](https://github.com/OS2World/APP-GRAPHICS-GBMV2/blob/ba020e738986437941cffabaf96e067b73d7a4dc/gbm/gbmiax.c) of GBM, the only description that was found
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

### More links

- [IBM Journal of Research and Development 35-1](https://archive.org/details/bitsavers_ibmIBMJourelopment351ibmrd3501a2M_2655382), 1991: names the IBM manual "IBM Image Access Executive, IAX, Program Description and Operations Manual, Release 1.0", 1988, order number SB11-8415-0. The manual itself was not found
- [VOICE Newsletter, May 2001](https://archive.org/details/os2-voice-newsletter-2001-05): on WarPaint

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [IBM KIPS bitmap](../i/ibm-kips-bitmap.md): another picture format of IBM that GBM reads

## Technical specification

By [`gbmiax.c`](https://github.com/OS2World/APP-GRAPHICS-GBMV2/blob/ba020e738986437941cffabaf96e067b73d7a4dc/gbm/gbmiax.c):

- The file has no header and no palette.
- One byte per pixel, a grey value.
- The width isn't in the file. GBM takes 512 unless told otherwise. The height is the length of the file divided by the width.
- The top row comes first.

## Open questions and notes

- Searched for this name: archive.org (titles and full text) and GitHub. The program itself and a sample were not found. A search of the web on 28 December 2026 found nothing more

## Sources

- Date: [IBM Journal of Research and Development 35-1](https://archive.org/details/bitsavers_ibmIBMJourelopment351ibmrd3501a2M_2655382)
- Description: [`gbmiax.c`](https://github.com/OS2World/APP-GRAPHICS-GBMV2/blob/ba020e738986437941cffabaf96e067b73d7a4dc/gbm/gbmiax.c)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [VOICE Newsletter, May 2001](https://archive.org/details/os2-voice-newsletter-2001-05)
