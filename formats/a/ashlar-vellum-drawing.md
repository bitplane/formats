---
id: ashlar-vellum-drawing
name: "Ashlar-Vellum drawing"
also_known_as: ["VLM"]
kinds: ["vector"]
extensions: ["vlm"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Ashlar"]
first_released: "~1989"
date_basis: "estimate, with a sourced limit of >=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ashlarVellumDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification"]
---

# Ashlar-Vellum drawing

Technical drawings from Vellum, a design program by Ashlar first released in 1989. Its successor is called Graphite.

## How to recognise it

The file starts `00 AB CD`, in the 27 files TrID used. The extension is `.vlm`. Ashlar's part files (`.vc6`) start with the same bytes.

## Versions and variants

The number at offset 4 is 2 in older files and 3 in later ones. The objects have a longer head in 3.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

- 145 different files on [DiscMaster](https://discmaster.textfiles.com/search?format=ashlarVellumDrawing), many of them small symbols

## Original software

- Ashlar-Vellum Graphite; Windows, macOS; full program, sold
- The program is still made by Ashlar

## Related formats

None recorded yet.

## Technical specification

No description was found. This is part of the layout, worked out from 39 samples. The straight lines of version 2 were drawn from it, and the pictures look right. Arcs, texts and dimensions weren't read in full, and version 3 only a little.

The file starts with `00 AB CD EF`, a u32 version, 2 or 3, and u32 offsets with the high byte first. The name of the file is at offset 64, and the views `Front`, `Right`, `Top` and `Model 1` follow. Then come the objects, the sheets, the layers and a list of the program's own kinds of object, each with a version.

### Packed numbers

Fractions are f64 with the end left out. In the first byte the top bit is the sign, the next three bits are a count n, and the low four bits are L.

| n | Value |
|---|---|
| 0 | the whole number L, 0 to 7. With bit 3 of L set it is negative, so `09` is -1 |
| 1 | one byte follows. The first 12 bits of the f64 are 3F8 + L, and the byte holds the next 8 bits |
| 3 to 7 | n bytes follow. The first byte of the f64 is 38 + L, and the others are the next n bytes |

So `1A 04` is 8.125 and `57 BA AA AA AA A0` is 0.10417. The case n = 2 isn't certain.

### Objects

An object has a byte for its kind, its length and its data. The length counts all of it and is one byte, or two bytes with 40 added to the first when it is 64 or more. More bytes that the length doesn't count can follow.

In a line the last six numbers are two points as x, y, z. The number of bytes fits exactly. Arcs have the same head and more numbers, probably a centre and a frame.

### Dimensions

A dimension holds its text as typed, and that can be a formula: `Length`, `WALL/2`, `Thread*1.8` or `(Centers-Length)/2`. Such names stand almost only in the small symbol files, such as `Thread` in bolts and nuts and `WALL` and `WIDTH` in doors and windows. So they are probably sizes that the user gives when placing the symbol, but the program wasn't run to see it. `#` probably stands for the measured number.

## Open questions and notes

- Arcs, curves, texts and the links between a dimension and what it measures
- How version 3 differs

## Sources

- <https://discmaster.textfiles.com/search?format=ashlarVellumDrawing>
- Date: [Wikipedia: Ashlar-Vellum](https://en.wikipedia.org/wiki/Ashlar-Vellum) (the company was founded in 1988 and Vellum came out in 1989)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Ashlar-Vellum Drawing (generic))
- <https://ashlar.com/>
- [Wikipedia: Ashlar-Vellum](https://en.wikipedia.org/wiki/Ashlar-Vellum)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Ashlar-Vellum Drawing (generic)`, `Ashlar-Vellum Part`
