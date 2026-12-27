---
id: lynxx-ccd
name: "Lynxx CCD image"
also_known_as: []
kinds: ["raster", "scientific or geospatial"]
extensions: ["ccd"]
mime_types: []
platforms: []
developers: ["SpectraSource Instruments"]
first_released: "<=1996"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "specification", "original software", "platform"]
---

# Lynxx CCD image

Pictures from the Lynxx, a small CCD camera for telescopes by SpectraSource Instruments of California. The camera was connected to a card in an IBM PC. Two pixels of 12 bits share three bytes.

## How to recognise it

No signature is known. The manual of the camera suggested the ending `.ccd`.

## Versions and variants

None recorded.

## What opens it

No program that reads these files was found.

## Documentation

- [Data formats of small CCD cameras](https://hea-www.harvard.edu/~swolk/thesis/node65.html): a page of the thesis of S. J. Wolk, 1996, with the packing
- [Investigation of a CCD camera for measurements of optical atmospheric turbulence](https://archive.org/details/DTIC_ADA252972), a thesis of the Naval Postgraduate School, March 1992: about the camera Lynxx PC Plus and its card, not the file

## Samples

None recorded yet.

## Original software

No copy was found. The camera came with programs for amateur astronomers, says the [thesis of 1992](https://archive.org/details/DTIC_ADA252972). It names two books by the maker that would help: "Lynxx/Lynxx Plus CCD Digital Imaging System User's Manual" (1990) and "PC-Lynxx Runtime Library Manual" (1991).

## Related formats

- [SBIG ST-4 / ST-6 camera image](../s/sbig-st-4-st-6-camera-image.md): another small CCD camera of the same time; the same thesis describes it

## Technical specification

From the thesis. There is no compression. Each group of three bytes holds two pixels:

| Byte | High half | Low half |
|---|---|---|
| 1 | low 8 bits of the first pixel | (same) |
| 2 | high 4 bits of the first pixel | high 4 bits of the second pixel |
| 3 | low 8 bits of the second pixel | (same) |

So the first pixel is `(byte 2 >> 4) × 256 + byte 1`, and the second is `(byte 2 & 15) × 256 + byte 3`. A value is between 0 and 4095.

## Open questions and notes

- The thesis of 1996 does not say how large a picture is, whether the file has a header, or which row comes first. The sensor of the Lynxx PC Plus had 192 x 165 pixels ([thesis of 1992](https://archive.org/details/DTIC_ADA252972)). A full picture of that size would have 47,520 bytes without a header.
- The thesis says "first nibble" and "second nibble" of byte 2. The table above takes the first one as the high half.
- No other description and no program that reads these files was found.

## Sources

- [Data formats of small CCD cameras](https://hea-www.harvard.edu/~swolk/thesis/node65.html)
- [Investigation of a CCD camera for measurements of optical atmospheric turbulence](https://archive.org/details/DTIC_ADA252972), 1992
