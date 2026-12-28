---
id: siruba-plt-sewing
name: "Siruba PLT sewing pattern"
also_known_as: ["PLT"]
kinds: ["vector"]
extensions: ["plt"]
mime_types: []
platforms: []
developers: ["Siruba"]
first_released: "<=2006"
date_basis: "sourced limit: the oldest list found that names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "documentation", "original software", "reverse engineering"]
---

# Siruba PLT sewing pattern

A pattern for a sewing machine by Siruba. Three lists of formats name it.

## How to recognise it

Only the ending is known. `.plt` is best known for files of pen plotters, mostly in [HPGL](../h/hp-gl.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |
| [Sierra's Stitch Era](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html) | reads and writes |

[pystitch](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/PltReader.py) and [libembroidery](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-plt.c) have readers for `.plt` too, but these take plotter commands (`PU` and `PD`, 40 steps to the millimetre) and don't mention Siruba.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two searches found no layout and no open reader that names Siruba.

## Samples

None recorded yet.

## Original software

The maker's own program was not found. [Embird 2026](https://www.embird.net/sw/embird/download.htm) (Windows 11 and older) has it in its list of formats. The free demo runs for 30 days, and no account is needed to download it. It isn't the program that the format was made for. Older versions, from 2017 on, are in the maker's [archive of old setup files](https://www.embird.net/sw/embird/oldfiles.htm).

Embird was not downloaded for this page.

## Related formats

- [HPGL](../h/hp-gl.md)

## Technical specification

Not known. It may be a plotter file after all, but no source says so.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Embird's list of formats, copy of 10 November 2006](http://web.archive.org/web/20061110074246/http://www.embird.com/sw/embird/formats.htm), has "PLT Siruba"
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Sierra: table of machine formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
- [Spanish table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html)
- [pystitch: `PltReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/PltReader.py)
- [libembroidery: `format-plt.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-plt.c)
- [Embird: download page](https://www.embird.net/sw/embird/download.htm)
- [Embird: old setup files](https://www.embird.net/sw/embird/oldfiles.htm)
