---
id: vp3-embroidery
name: "VP3 embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["vp3"]
mime_types: []
platforms: []
developers: ["Husqvarna Viking", "Pfaff"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# VP3 embroidery

Designs for the embroidery machines of Husqvarna Viking and Pfaff, after [VIP](../v/vip-embroidery.md). A file lists the threads and, for each, the stitches.

## How to recognise it

Begins with `25 76 73 6D 25 00` (`%vsm%` and a zero).

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python library) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Jason Weiler: VP3 file format](http://www.jasonweiler.com/VP3FileFormatInfo.html), worked out from files

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [VIP](../v/vip-embroidery.md): the format before it
- [VP4](../v/vp4-embroidery.md): the format after it

## Technical specification

From Jason Weiler's description. Sizes are in thousandths of a millimetre.

1. `%vsm%` and a zero; the length of a text (2 bytes); the text, with 2 bytes for each letter; a few unknown bytes; how many bytes are left.
2. The hoop: how far it goes to each side, its centre, width and height, with several unknown values.
3. The stitches: `78 78 55 55 01 00`, another text, and the number of colours.
4. For each colour, the distance to the next one, a position and the stitches.

Numbers have the high byte first. A stitch is two signed bytes, the step across and the step down, as pyembroidery reads them. If the first is `80`, the second is a code: 1 means that the two steps follow with 2 bytes each, and after them 2 more bytes (`80 02`); 3 means that the thread is cut.

## Open questions and notes

None recorded yet.

## Sources

- <http://www.jasonweiler.com/VP3FileFormatInfo.html>
- <https://github.com/EmbroidePy/pyembroidery>
- [Tyler Thorsted: embroidery formats](https://preservation.tylerthorsted.com/2023/12/01/embroidery-formats/)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `VP3 sewing machine file` (21 files)
- Date: no source
