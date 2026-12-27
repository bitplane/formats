---
id: airzip-accelerator-azv
name: "AirZip Accelerator image"
also_known_as: ["AZV"]
kinds: ["raster"]
extensions: ["azv"]
mime_types: ["image/vnd.airzip.accelerator.azv", "application/x-azv"]
platforms: ["Windows", "Windows CE"]
developers: ["AirZip"]
first_released: "<=2001"
date_basis: "sourced limit: a magazine wrote about it in October 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification"]
---

# AirZip Accelerator image

A compressed picture format by AirZip, for sending web pages with many pictures and for mobile devices. AirZip Accelerator, a filter in a web server, turned the pictures of a site into it while they were being sent, if the visitor had a program of AirZip installed ([AirZip](https://web.archive.org/web/20030628132951/http://www.airzip.com/accelerator.htm)).

## How to recognise it

Begins with `41 5A 01 42` (`AZ`, the byte 1, `B`). The extension is `.azv`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| AirZip plug-in for Internet Explorer 5 and later (Windows) | shows the pictures in web pages |
| AirZip for Windows, AirZip for WinCE | show them in other browsers, such as Netscape Navigator and Pocket IE |

No open reader was found.

This comes from the maker's own pages. No files have been opened to test it.

## Documentation

- [IANA: image/vnd.airzip.accelerator.azv](https://www.iana.org/assignments/media-types/image/vnd.airzip.accelerator.azv)
- AirZip's pages of 2003, copies in the web archive: [Accelerator](https://web.archive.org/web/20030628132951/http://www.airzip.com/accelerator.htm), [downloads](https://web.archive.org/web/20030623004546/http://www.airzip.com/downloadreg.htm)

## Samples

From AirZip's [demonstration](https://web.archive.org/web/20030624090953/http://www.airzip.com/demo/demo.htm), copies of 2003 in the web archive. The demonstration also shows some of the pictures as BMP, GIF and JPEG, which helps to compare:

- [azLogo.AZV](https://web.archive.org/web/20030624083111/http://www.airzip.com/demo/azLogo.AZV) (1 kB): the logo
- [map.AZV](https://web.archive.org/web/20030624100326/http://www.airzip.com/demo/map.AZV) (7 kB): a map
- [map2.AZV](https://web.archive.org/web/20030624100958/http://www.airzip.com/demo/map2.AZV) (5 kB): a map
- [blueprint.AZV](https://web.archive.org/web/20031017121957/http://www.airzip.com/demo/blueprint.AZV) (25 kB): a drawing
- [Standard X-ray - hand.AZV](https://web.archive.org/web/20030624075923/http://www.airzip.com/demo/Standard%20X-ray%20-%20hand.AZV) (19 kB): an X-ray picture of a hand, also [as BMP](https://web.archive.org/web/20030624052557/http://www.airzip.com/demo/bmp_x-ray.htm)
- [NI.AZV](https://web.archive.org/web/20030624075115/http://www.airzip.com/demo/NI.AZV) (250 kB): not looked at

## Original software

- [AzpCtl.CAB](https://web.archive.org/web/20040515081640/http://www.airzip.com/download/AzpCtl.CAB) (219 kB): the free plug-in for Internet Explorer, version 1.0.1.6, copy of 2004 in the web archive
- The [download page](https://web.archive.org/web/20030623004546/http://www.airzip.com/downloadreg.htm) also offered the viewer for the Compaq iPAQ. The program for web servers cost $5,000 in 2001. No copies of these were found

It was not opened for this page.

AirZip also licensed its converter and codecs to other companies.

## Related formats

None known.

## Technical specification

Not known. The registration says that the specifications are "proprietary and confidential". Two articles say a little: the picture is cut into blocks, which are studied with neural networks ([EE Times, June 2002](https://web.archive.org/web/20030626063746/http://www.airzip.com/news13.htm)), and a large picture can be sent in tiles ([Network World, August 2002](https://web.archive.org/web/20030801042150/http://airzip.com/news14.htm)).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Network World, 29 October 2001](https://web.archive.org/web/20030626070030/http://www.airzip.com/news3.htm), on AirZip's site
- [IANA: image/vnd.airzip.accelerator.azv](https://www.iana.org/assignments/media-types/image/vnd.airzip.accelerator.azv)
- AirZip: [Accelerator](https://web.archive.org/web/20030628132951/http://www.airzip.com/accelerator.htm), [downloads](https://web.archive.org/web/20030623004546/http://www.airzip.com/downloadreg.htm), [demonstration](https://web.archive.org/web/20030624090953/http://www.airzip.com/demo/demo.htm)
- [EE Times, June 2002](https://web.archive.org/web/20030626063746/http://www.airzip.com/news13.htm) and [Network World, August 2002](https://web.archive.org/web/20030801042150/http://airzip.com/news14.htm), on AirZip's site
