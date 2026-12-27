---
id: barudan-fdr-fmc-disk
name: "Barudan FDR and FMC disk"
also_known_as: ["FDR", "FMC", "S-FMC"]
kinds: ["vector"]
extensions: ["fdr", "fmc"]
mime_types: []
platforms: ["Windows"]
developers: ["Barudan"]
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
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Barudan FDR and FMC disk

The floppy disks of Barudan's embroidery machines. FDR and FMC are Barudan's names for them. They aren't ordinary computer disks, so a program has to read and write them sector by sector; the endings `.fdr` and `.fmc` stand for a design on such a disk.

## How to recognise it

Not known.

## Versions and variants

Embird can work with four kinds: Barudan FDR, FDR HD, FMC and S-FMC. Barudan's own TES Viewer has "Barudan FDR 1.44" and "Barudan FMC". Sierra's table gives its "Barudan HD" the ending `.u01`, so the designs on a disk of that kind are [U01](../b/barudan-u01-embroidery.md) files.

## What opens it

| Program | What it does |
|---|---|
| [Barudan TES Viewer](https://archive.org/details/manualzilla-id-5877746) (Windows) | reads, writes and formats FDR 1.44 and FMC floppies |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists the four kinds of disk |
| [Sierra's Stitch Era](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html) | sends FDR and FMC designs to a machine, but doesn't read or save them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Embird's list of formats](https://www.embird.net/sw/embird/formats.htm)
- [Sierra: table of machine formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)

Two searches found no layout and no open reader.
- [TES Viewer 3-01, manual](https://archive.org/details/manualzilla-id-5877746), a scan: the menu "Machine disk"

## Samples

None recorded yet.

## Original software

- [TES Viewer 3](http://web.archive.org/web/20060822011817/http://www.barudan.com:80/accessories/Software/TES/Viewer/TESViewer.exe), `TESViewer.exe`, 12.9 MB, saved from Barudan's site in 2006. Barudan put its name on it; the program is by Compucon. Its manual names Windows 2000 and XP. The floppies need a real floppy drive

It was not downloaded for this page. The bigger TES programs were sold.

## Related formats

- [Barudan U01](../b/barudan-u01-embroidery.md), [DSB](../b/barudan-dsb-embroidery.md) and [DAT](../b/barudan-dat-embroidery.md): files with Barudan's stitch code

## Technical specification

Not known.

## Open questions and notes

- Wilcom's list has "FDR-3" for a newer Barudan machine that takes `.U03` files; that is on the page of U01.

## Sources

- Date: not found
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Sierra: table of machine formats](https://www.sierra-software.com/downloads/manuals/se20/emb-io-compatibility.html)
- [TES Viewer 3-01, manual](https://archive.org/details/manualzilla-id-5877746)
- [Barudan: software downloads in 2008](http://web.archive.org/web/20080915060753/http://www.barudan.com:80/series.aspx?type=SoftwareDownloads) (web archive)
