---
id: juki-ams-embroidery
name: "Juki AMS stitch data (M1, M2, M3)"
also_known_as: ["M1", "M2", "M3", "Juki EMS"]
kinds: ["vector"]
extensions: ["m1", "m2", "m3"]
mime_types: []
platforms: []
developers: ["Juki"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "documentation", "reverse engineering"]
---

# Juki AMS stitch data (M1, M2, M3)

Stitch data for Juki's AMS sewing machines. There are three endings, `.m1`, `.m2` and `.m3`. Of the programs looked at, only Embird lists all three; the others know `.m3`.

## How to recognise it

Only the endings are known.

## Versions and variants

| Ending | Listed by |
|---|---|
| `.m1`, `.m2` | Embird |
| `.m3` | Embird, Stitch Era, DRAWings 8 PRO, My Creative Studio |

How the three differ is not known.

## What opens it

| Program | What it does |
|---|---|
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats, for all three; it also lists a Juki AMS floppy disk format |
| [Stitch Era](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html) (Sierra) | reads and writes `.m3` |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes `.m3` |
| [My Creative Studio](https://support.oesd.com/article/152-formats-supported) | reads and writes `.m3` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Embird's list of formats](https://www.embird.net/sw/embird/formats.htm)
- [Stitch Era's table of formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
- [OESD: formats of My Creative Studio](https://support.oesd.com/article/152-formats-supported)

One search found no layout and no open reader.

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): five `.m3` files, 405 to 993 bytes, made with Wings My Editor. The same five designs are there in many other formats. Not opened here.

## Original software

- [Juki PM-1](https://www.juki.co.jp/industrial_e/products_e/related_e/system_e/detail.php?cd=PM-1_E), Juki's own program for making sewing data for the AMS series and other machines. Its page doesn't name the endings of its files.

## Related formats

None known.

## Technical specification

No description of the layout was found.

## Open questions and notes

- The sample files are small and exist as other formats too, so the layout could be worked out by comparing them.

## Sources

- Date: no source
- [Embird's list of formats](https://www.embird.net/sw/embird/formats.htm)
- [Stitch Era's table of formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
- [OESD: formats of My Creative Studio](https://support.oesd.com/article/152-formats-supported)
