---
id: ursa-chart-motif
name: "MacStitch and WinStitch chart (CHART, MOTIF)"
also_known_as: ["CHART", "MOTIF", "X-Stitch Studio chart", "WinStitch chart"]
kinds: ["vector"]
extensions: ["chart", "motif"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Ursa Software"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest description"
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

# MacStitch and WinStitch chart (CHART, MOTIF)

The cross stitch charts of WinStitch and MacStitch, two versions of one program by Ursa Software, for Windows and the Mac. It was called X-Stitch Studio before. A `.chart` file is a whole pattern. A `.motif` file is a small piece of a design, kept to be used again.

## How to recognise it

| File | How it starts |
|---|---|
| `.chart` | two zero bytes at offset 2, then the text `An Ursa Software File,` and the bytes `01 00 00` |
| `.motif` | text, with `"Studio Motif V1"` in quotes at the start |

These come from TrID's definitions, which are made by comparing files. They aren't the maker's rules.

## Versions and variants

[myriaCross](https://web.archive.org/web/20080626152437/http://www.myriacross.com:80/info-en.html) lists versions 1 and 2 of the chart and version 1 of the motif in 2008. Later it tells apart files of WinStitch 2009 and 2010. A WinStitch 2009 pattern can also be saved so that it can only be read.

## What opens it

| Program | What it does |
|---|---|
| [WinStitch](https://sites.fastspring.com/ursasoftware/product/WindowsVersionStore) (Windows) and MacStitch (Mac) | read and write |
| [myriaCross](https://web.archive.org/web/20161225020521/http://myriacross.com/ChangesEdt-en.pdf) (Windows) | reads charts and motifs, writes WinStitch 2009 charts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two searches found no layout and no open reader. The [OXS pattern](../o/open-cross-stitch.md) is the format that Ursa Software made for passing charts to other programs, and that one is described.

## Samples

None recorded yet.

## Original software

- Shop pages of [WinStitch](https://sites.fastspring.com/ursasoftware/product/WindowsVersionStore) and [MacStitch](https://sites.fastspring.com/ursasoftware/product/OSXVersion). They are sold
- [X-Stitch Studio 1.7](https://archive.org/details/xssdem17_zip) (2.4 MB, June 1999), an old demo that can't save, for Windows
- [MacStitch](https://archive.org/details/tucows_204746_MacStitch) (1.6 MB, December 2000), for System 7.1 or later

The two old ones were not run for this page. Whether they have the same endings isn't known.

## Related formats

- [OXS cross stitch pattern](../o/open-cross-stitch.md)
- [Ursa thread palette](../u/ursa-thread-palette.md)
- [myriaCross pattern](../m/myriacross-pattern.md)

## Technical specification

No description of the layout was found.

## Open questions and notes

- What the numbers around the text at the start of a chart mean isn't known.
- `.motif` is also an ending in the [software of Sierra](../s/sierra-dsg-embroidery.md).

## Sources

- Date: <https://web.archive.org/web/20080626152437/http://www.myriacross.com:80/info-en.html> (copy of 26 June 2008, names both endings)
- [myriaCross: what it reads and writes](https://web.archive.org/web/20080626152437/http://www.myriacross.com:80/info-en.html), 2008: the endings, the older name, and that Ursa Software owns it
- [myriaCross: changes to the editor](https://web.archive.org/web/20161225020521/http://myriacross.com/ChangesEdt-en.pdf) and [to the viewer](https://web.archive.org/web/20100906202824/http://www.myriacross.com:80/history-qv-en.html)
- [WinStitch: shop page](https://sites.fastspring.com/ursasoftware/product/WindowsVersionStore)
- TrID definitions for the [chart](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28chart%29%20%28application_octet-stream%29%20MacStitchWinStitch%20design.yaml) and the [motif](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28motif%29%20%28text_plain%29%20MacStitchWinStitch%20Motif.yaml)
- Internet Archive: [X-Stitch Studio 1.7](https://archive.org/details/xssdem17_zip) with its [ReadMe](https://archive.org/download/xssdem17_zip/xssdem17.zip/ReadMe.txt), and [MacStitch at Tucows](https://archive.org/details/tucows_204746_MacStitch)
