---
id: lightning-strike
name: "Lightning Strike"
also_known_as: ["CIS/COD"]
kinds: ["raster"]
extensions: ["cod"]
mime_types: ["image/cis-cod"]
platforms: []
developers: ["Infinop", "Computer and Information Sciences"]
first_released: "<=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Lightning Strike"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# Lightning Strike

A lossy picture format by Infinop, meant for web pages in the mid-1990s. It packs pictures with [wavelets](https://fileformats.archiveteam.org/wiki/Wavelet_compression). Browsers needed a plug-in to show it. The satellite pictures on the German D-Sat 1 disc use it too.

## How to recognise it

Files begin with `CIS`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2.3, 2.4, 2.5, 3.0 | 1996 and later | Four versions of the file are known | [CIS/COD site](https://cod.igada.de/documentation.html) |

The version of the program is not always the same as the version of the file.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Lightning Strike Image Compressor 2.5 and 2.6 (Windows) | the maker's own: reads and writes |
| Netscape plug-ins 1.7 to 3.1.3 | the maker's own: show it in the browser |
| Infinop's Java applet | shows some version 3.0 pictures |

This comes from the CIS/COD site and the ArchiveTeam wiki. No files have been opened to test it.

## Documentation

- [CIS/COD site](https://cod.igada.de/documentation.html): collects what is known, with a description of the version 3.0 header for the Kaitai Struct tool
- [Infinop's information page](https://web.archive.org/web/19970613234152/http://www.infinop.com/nhtml/lsinfo.shtml), archived 1997
- [Patent WO1998040842A1](https://www.google.com/patents/WO1998040842A1), possibly about this method

## Samples

- [Microsoft Internet Explorer Starter Kit](https://archive.org/details/microsoft-internet-explorer-starter-kit) → WIN95/ENG/EXTRAS/CONTROLS/INFINOP/COD/*.COD
- [fox.cod](https://entropymine.com/samples/cod/fox.cod), [wolf.cod](https://entropymine.com/samples/cod/wolf.cod)
- [exodus2000.cod](http://cf.uba.uva.nl/en/collections/rosenthaliana/menasseh/gif/exodus2000.cod) ([archived copy](https://web.archive.org/web/20151028214333/http://cf.uba.uva.nl/en/collections/rosenthaliana/menasseh/gif/exodus2000.cod))
- 221 confirmed images recovered from the Internet Archive (13 v2.3, 19 v2.4, 147 v2.5, 42 v3.0)

## Original software

- [Lightning Strike Image Compressor 2.5](https://www.sac.sk/download/graph/lsic25.zip), file dated 11 April 1996; reads and writes COD, BMP and TGA
- Version 2.6, file dated 17 October 1996, also handles GIF and JPEG; see the [CIS/COD site](https://cod.igada.de/resources.html)

## Related formats

- [Lightning Strike Video](../l/lightning-strike-video.md) (LSVX): a video codec with the same name

## Technical specification

The header is known in part, through the [CIS/COD site](https://cod.igada.de/documentation.html). How the wavelet data is packed is not known.

## Open questions and notes

- The author of the CIS/COD site is working towards an open viewer.
- What "CIS" stands for is not certain; the site thinks it is the company Computer and Information Sciences, Inc.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lightning_Strike>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lightning_Strike), CC0
- <https://cod.igada.de/documentation.html>
- <https://cod.igada.de/resources.html>
- <https://cod.igada.de/2025/10/22/archived-ciscod-images.html>
- <https://wiki.multimedia.cx/index.php/LSV>
- <https://cod.igada.de/2025/05/07/understanding-the-cis-cod-image-file-format.html>
