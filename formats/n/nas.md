---
id: nas
name: "NAS"
also_known_as: []
kinds: ["raster"]
extensions: ["nas"]
mime_types: []
platforms: ["Windows"]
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
status: researched
needs: ["date", "versions", "reverse engineering"]
---

# NAS

An archive of compressed pictures with a palette, used by Das2, a visual novel program for Windows by Bunny Pro. Only the wiki describes it.

## How to recognise it

Begins with `4E 41 00 00` ("NA" and two zero bytes). The extension is `.nas`.

## Versions and variants

None recorded yet.

## What opens it

No program that opens it was found.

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

- Corsage, a disc with these files: see Samples. It is listed there with the year 1998; it wasn't opened for this page

## Related formats

- [DPK](https://fileformats.archiveteam.org/wiki/DPK): the archive in which the files are found

## Technical specification

From the ArchiveTeam wiki:

- the signature, then the size of the data (4 bytes)
- a palette of 256 colours, 3 bytes each, in the order red, blue, green according to the wiki
- blocks, each beginning with `NB` or `AD`. Most files have one `NB` block.

An `NB` block has the width, the height, three numbers of unknown meaning (2 bytes each), the length of the data (4 bytes) and the packed picture. How it is packed is not known. An `AD` block has 362 bytes of unknown meaning.

## Open questions and notes

- The order red, blue, green in the palette is unusual. It may be a slip on the wiki page. No second source was found to check it.
- GARbro and PNGCrushCS have no reader for it.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NAS), CC0
