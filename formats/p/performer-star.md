---
id: performer-star
name: "IRIS Performer star chart (STAR)"
also_known_as: ["STAR"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["star"]
mime_types: []
platforms: ["SGI IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=1995"
date_basis: "sourced limit: the IRIS Performer guide of 1995 describes the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# IRIS Performer star chart (STAR)

The stars of the night sky for 3D scenes, as plain text. The example that came with IRIS Performer has the 3010 brightest stars, taken from the Yale Compact Star Chart. The program draws them as points of light at dusk, night and dawn.

## How to recognise it

By the ending `.star`. It is a text file without a signature. Each line begins with `s`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Performer (IRIX, closed) | came with a loader for it, in source code |

## Documentation

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691) (Silicon Graphics, 1995), chapter 9: the description of the format

## Samples

The guide prints the ten brightest stars from the example `3010.star`.

## Original software

- [IRIS Performer 2.2](https://archive.org/details/iris-performer-2-2) (December 1997), for IRIX 6.2 and later: SGI's toolkit with the loader and its source code
- [IRIS Performer 2.2](https://archive.org/details/SGIIRISPerformer22), another copy

None of them was opened for this page.

## Related formats

None known.

## Technical specification

One line for each star: the letter `s`, then x, y and z on a sphere with radius 1, the brightness, and a name that may be missing.

```
s -0.18746032 0.93921369 -0.28763914 1.00 Sirius
s -0.06323564 0.60291260 -0.79529721 1.00 Canopus
```

## Open questions and notes

- The source code of the loader is on the disc of IRIS Performer 2.2. It was not opened; it would settle the open points.

## Sources

- [IRIS Performer Programmer's Guide](https://archive.org/details/manualzilla-id-5665691)
