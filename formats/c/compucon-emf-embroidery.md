---
id: compucon-emf-embroidery
name: "Compucon EMF embroidery"
also_known_as: ["EMF", "unified embroidery format"]
kinds: ["vector", "raster"]
extensions: ["emf"]
mime_types: []
platforms: []
developers: ["Compucon"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "documentation", "samples", "original software", "reverse engineering"]
---

# Compucon EMF embroidery

The "unified" design file of Compucon's EOS 3 (Embroidery Operating System). One file holds the outlines, the stitches and the picture. It has nothing to do with the Windows format that has the same ending.

## How to recognise it

Only the ending is known. A file with the ending `.emf` is far more likely to be a Windows [Enhanced Metafile](../e/enhanced-metafile.md). Those start with a header record whose type is 1 and have the text ` EMF` at byte 40, so a reader that checks for it won't mix them up.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Compucon EOS 3 | writes, and so reads, the format, as told in a trade magazine |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Screen Printing: digitizing software](https://screenprintingmag.com/digitizing-software/amp/) (April 2007): what one file holds

One search found no layout, no open reader and no page by the maker about it.

## Samples

None recorded yet.

## Original software

Compucon EOS 3. No copy was found. The web archive only has files for versions before it, from the maker's old site: an [update to EOS 1.1](http://web.archive.org/web/20020423065151/http://www.compucon.gr:80/ftp/EOSv1.1/Eos11_upd.exe) (13.8 MB) and the [update of October 2002 for EOS 2.0](http://web.archive.org/web/20030420220844/http://www.compucon.gr:80/ftp/common/download/full/EOS2.0_October_2002_Full_Update.exe) (1.5 MB). A [driver for a HASP dongle](http://web.archive.org/web/20030121193133/http://www.compucon.gr:80/ftp/common/download/drivers/hldrv32.exe) lies beside them.

None of them was opened for this page.

## Related formats

- Compucon REF: a [Spanish table](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) lists `.ref` as another working file of Compucon's embroidery system. Nothing else was found about it.
- [Enhanced Metafile](../e/enhanced-metafile.md): the same ending, another format.

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://screenprintingmag.com/digitizing-software/amp/> (April 2007)
- [Screen Printing: digitizing software](https://screenprintingmag.com/digitizing-software/amp/)
- Compucon's old site in the web archive: the names of the three files linked above
