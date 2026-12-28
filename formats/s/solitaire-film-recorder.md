---
id: solitaire-film-recorder
name: "Solitaire film recorder (SIR)"
also_known_as: []
kinds: ["raster"]
extensions: ["sir"]
mime_types: []
platforms: []
developers: ["Management Graphics"]
first_released: "<=1991"
date_basis: "sourced limit: the date of netpbm's manual page; our estimate without a source: about 1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# Solitaire film recorder (SIR)

A picture file for Solitaire film recorders by Management Graphics (MGI). A film recorder puts a picture from a computer onto photographic film.

## How to recognise it

Files start with `4F 3A`, going by netpbm's source.

## Versions and variants

| Type | Picture |
|---|---|
| MGI type 11 | colour |
| MGI type 17 | grey |

From netpbm.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm sirtopnm | reads types 11 and 17; `pnmtosir` writes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [netpbm: sirtopnm](https://netpbm.sourceforge.net/doc/sirtopnm.html), dated 20 March 1991
- [netpbm: `sirtopnm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/advanced/converter/other/sirtopnm.c): the layout

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Solitaire" together with "film recorder" and "Management Graphics".

## Related formats

None known.

## Technical specification

Low byte first, 16-bit numbers. The type is at 4, the width at 8 and the height at 10. The header has 3072 bytes. The picture follows with no packing, 8 bits for each value. Colour pictures have all the red first, then the green, then the blue.

## Open questions and notes

- The format existed by March 1991, the date of netpbm's manual page.

## Sources

- Date, as a limit: <https://netpbm.sourceforge.net/doc/sirtopnm.html>
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 415
- <https://netpbm.sourceforge.net/doc/sirtopnm.html>
- <https://sourceforge.net/p/netpbm/code/HEAD/tree/advanced/converter/other/sirtopnm.c>
- <https://en.wikipedia.org/wiki/Film_recorder>
