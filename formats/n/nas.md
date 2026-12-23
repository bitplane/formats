---
id: nas
name: "NAS"
also_known_as: []
kinds: ["raster"]
extensions: ["nas"]
mime_types: []
platforms: []
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NAS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "original software", "reverse engineering"]
---

# NAS

A .NAS file is a compressed paletted image archive format. The format appears to be proprietary and specific to the Bunny Pro. Das2 visual novel software for Windows.

See also [DPK](https://fileformats.archiveteam.org/wiki/DPK).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

- This format has the signature `4E 41 00 00`
- Payload-size (int)
- A fixed-size palette of 256 entries totalling 768 bytes. Each entry is a 3-byte tuple for the red, blue and green component. (Most images do not use all 256 entries but the palette is always 768 bytes)
- A series of chunks, either starting with the bytes `AD` or `NB`. Most images only have a single `NB` chunk.

#### NB chunk

The NB chunk contains image data and has the following format:

- Signature (`NB`)
- Image width (short)
- Image height (short)
- Unknown 1 (short) — usually 0 or 1
- Unknown 2 (short) — always 0
- Unknown 3 (short) — always 1
- Length of data (int)
- Image data

The image data is compressed and the method is unknown.

#### AD chunk

The format of this chunk is unknown:

- Signature (`AD`)
- Data (362 bytes)

- Notes: written out on the wiki page

## Samples

- [Corsage](https://archive.org/details/Corsage_1653931983498) → ...Disc 1.iso → NAS.DPK ([DPK](https://fileformats.archiveteam.org/wiki/DPK) format) → *.NAS

## Original software

- Best starting point available: nothing found yet
- Remark: the layout is published

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- a published layout exists, so this is a reader to write and not a puzzle

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NAS), CC0
