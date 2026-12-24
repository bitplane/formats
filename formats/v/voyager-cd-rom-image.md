---
id: voyager-cd-rom-image
name: "Voyager and Viking CD-ROM image (IMQ, IBG)"
also_known_as: ["PDS compressed image", "NASA IMQ", "Voyager browse image"]
kinds: ["scientific or geospatial"]
extensions: [".imq", ".ibg"]
mime_types: []
platforms: []
developers: ["NASA", "Jet Propulsion Laboratory"]
first_released: "<=1991"
date_basis: "sourced limit: the date of NASA's description, 7 January 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Voyager and Viking CD-ROM image (IMQ, IBG)

The pictures on NASA's CD-ROMs from the Voyager probes to the outer planets. `.imq` files hold the full picture of 800 × 800 pixels, packed with a Huffman code. `.ibg` files are small "browse" pictures of 200 × 200 pixels, not packed. Both start with a text label in the style of [PDS](../p/pds.md).

## How to recognise it

The label starts with `NJPL1I00PDS1`. In `.imq` files two bytes with the length of the line come before it.

## Versions and variants

- **`.imq`**: 800 × 800, packed.
- **`.ibg`**: 200 × 200, not packed. They are on the last disc of each planet, in the folder `BROWSE`.
- **Viking Orbiter `.imq`**: 1,056 rows of 1,204 bytes. NASA's decoder has a second set of sizes for it.

A file is named after the count of the spacecraft's clock, such as `C1234567.IMQ`.

## What opens it

| Program | What it does |
|---|---|
| [xv](https://github.com/jasper-software/xv/blob/22d974daa59b2b7102c9388d85e873131eec911e/src/vdcomp.c) | reads `.imq` with NASA's program `vdcomp` |
| [ISIS](https://github.com/DOI-USGS/ISIS3/blob/eb5aafb0155c88f20242067908c704d4248558e0/isis/src/voyager/apps/voy2isis/main.cpp) | `voy2isis` reads both packed and unpacked files. It also calls `vdcomp` |
| [IBG_Browser](https://aminet.net/gfx/show/IBG_Browser.readme) | shows `.ibg` on an Amiga |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VOLINFO.TXT](https://pds-imaging.jpl.nasa.gov/data/vg2-n-iss-2-edr-v1.0/vg_0009/document/volinfo.txt), NASA's description of the discs, with both formats and the packing
- [vdcomp.c](https://github.com/jasper-software/xv/blob/22d974daa59b2b7102c9388d85e873131eec911e/src/vdcomp.c), NASA's decoder in the copy that comes with xv

## Samples

- [Voyager disc 9 of the Planetary Data System](https://pds-imaging.jpl.nasa.gov/data/vg2-n-iss-2-edr-v1.0/vg_0009/)

## Original software

None recorded yet.

## Related formats

- [PDS](../p/pds.md): the family of labels
- [IBG picture (Invitation au voyage)](../i/ibg-picture.md): another format with the same extension

## Technical specification

From NASA's description, checked against `vdcomp.c`. Both come from NASA; no independent decoder was found. Low byte first.

**Label.** Lines of the form `NAME = value`. `^IMAGE_HISTOGRAM`, `^IMAGE` and similar names give the number of the record where a part starts, counted from 1.

**`.ibg`.** All records have 200 bytes. A part starts at (number of the record − 1) × 200. In NASA's example the label takes 10 records, the histogram starts at record 11 and the picture at record 17. The histogram is 256 numbers of 4 bytes. The picture is 200 records with one byte per pixel.

**`.imq`.** Each record starts with 2 bytes that give its length. After a record of odd length comes one more byte that does not count. The records are:

1. the label, one line per record, up to a line `END`
2. the histogram of the picture: 256 numbers of 4 bytes, in 2 records
3. the histogram of the differences: 511 numbers of 4 bytes, in 3 records
4. a table with engineering data
5. 800 packed rows

Viking files have the first histogram in 1 record and the second in 2, and 1,056 more records with one header for each row before the picture.

**Packing.** Each row stands alone. Its first byte is the first pixel as it is. Then come Huffman codes, from the highest bit of each byte down. Each code stands for the pixel before minus the present pixel, from −255 to 255. A row unpacks to 836 bytes: 800 pixels and 36 bytes with engineering data. A Viking row has 1,204 bytes.

**Code tree.** It is built from the histogram of the differences, whose first number belongs to −255:

1. Leave out differences that never occur. Sort the others by how often they occur, rarest first. Equal ones stay in the order of the table.
2. Take the first two. The rarest becomes the branch for bit 0, the next one the branch for bit 1.
3. Put the pair back into the list with the sum of both. If the sum equals that of others, it goes before them.
4. Go on until one tree is left.

## Open questions and notes

None recorded yet.

## Sources

- [VOLINFO.TXT](https://pds-imaging.jpl.nasa.gov/data/vg2-n-iss-2-edr-v1.0/vg_0009/document/volinfo.txt)
- [vdcomp.c](https://github.com/jasper-software/xv/blob/22d974daa59b2b7102c9388d85e873131eec911e/src/vdcomp.c)
