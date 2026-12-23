---
id: lightning-strike
name: "Lightning Strike"
also_known_as: []
kinds: ["raster"]
extensions: ["cod"]
mime_types: ["image/cis-cod"]
platforms: []
developers: []
first_released: "<=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Lightning Strike"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Lightning Strike

Lightning Strike is a [wavelet-compressed](https://fileformats.archiveteam.org/wiki/Wavelet_compression) raster image format, and associated software, developed by Infinop, Inc.

## How to recognise it

Files apparently begin with the ASCII signature "`CIS`".

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Infinop Java applet NEWJAVA.ZIP | partial: opens some but not all version 3.0 images |
| LSIC 2.5 / 2.6 (Windows) and Netscape plug-ins 1.7 to 3.1.3 | original program: LSIC reads COD and writes BMP or TGA |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Lightning Strike Image Compressor (LSIC) v2.5](https://www.sac.sk/download/graph/lsic25.zip) (32-bit Windows GUI)
- [ls26.exe](ftp://ftp.cis.nctu.edu.tw/pub/csie/Software/Windows/WWW-Browsers/Plug-In/ls26.exe) - Netscape plug-in v2.6
- [lstplug.exe](http://ftp.sunet.se/pub/pc/windows/winsock-indstate/WWW-Browsers/Plug-In/lstplug.exe) - Netscape plug-in v1.7

## Documentation

- Notes: header documented (Kaitai Struct for version 3.0, file(1) magic); the wavelet and entropy coding are not; patent WO1998040842A1 describes the method

### More links

- [Lightning Strike Information](https://web.archive.org/web/19970613234152/<http://www.infinop.com/nhtml/lsinfo.shtml)> (from archive.org)
- [A press release about the ActiveX control](http://www.thefreelibrary.com/Infinop,+Inc.+Announces+the+Lightning+Strike+Wavelet+Images+for...-a018572292)
- Patents possibly related to this format: [WO1998040842A1](https://www.google.com/patents/WO1998040842A1)
- [DSat - Decoding a 1990s file format](https://dsat.igada.de/) ...

## Samples

- [Microsoft Internet Explorer Starter Kit](https://archive.org/details/microsoft-internet-explorer-starter-kit) → WIN95/ENG/EXTRAS/CONTROLS/INFINOP/COD/*.COD
- [fox.cod](https://entropymine.com/samples/cod/fox.cod), [wolf.cod](https://entropymine.com/samples/cod/wolf.cod)
- [exodus2000.cod](http://cf.uba.uva.nl/en/collections/rosenthaliana/menasseh/gif/exodus2000.cod)
- 221 confirmed images recovered from the Internet Archive (13 v2.3, 19 v2.4, 147 v2.5, 42 v3.0)

## Original software

- Lightning Strike Image Compressor 2.5; Windows 32-bit; not stated
- Exports: LSIC 2.5 opens COD and saves BMP or TGA; the site's author converted all 42 v3.0 images this way
- Best starting point available: a program that writes it

## Related formats

- Compression: Lightning Strike Video (LSVX), same company; decoder notes on MultimediaWiki

## Technical specification

Not written yet.

## Open questions and notes

- someone is already working on an open viewer: the CIS/COD site by R. Jäschke states that as its goal
- Other work: PNGCrushCS open issue #566 (Lightning Strike (.cod), Corel Wavelet (.wi), Elecard Wavelet (.wlt), J Wavelet (.wic), Wa)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lightning_Strike>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lightning_Strike), CC0
- <https://cod.igada.de/documentation.html>
- <https://cod.igada.de/resources.html>
- <https://cod.igada.de/2025/10/22/archived-ciscod-images.html>
- <https://wiki.multimedia.cx/index.php/LSV>
- <https://cod.igada.de/2025/05/07/understanding-the-cis-cod-image-file-format.html>
