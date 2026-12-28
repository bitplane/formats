---
id: envideo-evo
name: "EnVideo movie (EVO)"
also_known_as: ["EnSight movie", "EnVe movie"]
kinds: ["video"]
extensions: ["evo"]
mime_types: []
platforms: ["Windows", "Linux", "Unix", "macOS"]
developers: ["Computational Engineering International (CEI)"]
first_released: "<=2001"
date_basis: "sourced limit: the maker's page on EnVideo, saved in January 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# EnVideo movie (EVO)

Films of scientific pictures made with EnSight, a program that shows the results of simulations. The maker says they are about as large as AVI and MPEG files but look better. A film can also be in stereo or made for a wall of several screens.

## How to recognise it

Only the ending is known.

## Versions and variants

- With loss or without loss
- The manual of EnSight 8.2 names a setting `Compression RLE`

## What opens it

| Program | What it does |
|---|---|
| EnVideo by CEI | the maker's free player; also plays AVI and MPEG |
| EnVe by CEI | the maker's editor; reads and writes the format, and also AVI, MPEG and animated GIF |
| EnSight by CEI | writes the format |
| Konvertor (Windows, closed) | reads the file, by its own list |

None of the programs was run for this page.

## Documentation

No description of the bytes was found.

- [EnVideo](http://web.archive.org/web/2006id_/http://www.ensight.com/envideo.html), by the maker
- [EnSight 8.2 Interface Manual](https://dav.lbl.gov/archive/NERSC/Software/ensight/docs82/InterfaceManual.pdf) (August 2006, PDF): how to write a film from Python
- [EVO Animation File Library](http://web.archive.org/web/20080704170655/http://www.ensight.com/downloads/doc_details-18.html) at CEI, saved page of 2008: an open source library that reads and writes `.evo`. The format has compression with and without loss, and stereo pictures. The [library](http://web.archive.org/web/20061111013539/http://www.ensight.com/downloads/doc_download-18.html) is saved. It was not opened for this page

## Samples

Saved from the maker's site:

- [ftruck.evo](http://web.archive.org/web/20020220045906/http://www.ensight.com:80/images/ftruck.evo) and [ice.evo](http://web.archive.org/web/20020220051521/http://www.ensight.com:80/images/ice.evo), 2002
- [anim1.evo](http://web.archive.org/web/20030503110309/http://www.ensight.com:80/animations/anim1.evo) to [anim20.evo](http://web.archive.org/web/20021113231648/http://www.ensight.com:80/animations/anim20.evo), 2002 and 2003
- [airbag_jpg.evo](http://web.archive.org/web/20040130031532/http://www.ensight.com:80/currentissue/images/airbag_jpg.evo) and [airbag_rle.evo](http://web.archive.org/web/20040130032045/http://www.ensight.com:80/currentissue/images/airbag_rle.evo), 2004: by their names, one film with two kinds of compression
- [Examples of EnVideo 8](http://web.archive.org/web/20060315032446/http://www.ensight.com/products/viewers/envideo8/examples.tar.gz), 2006

None of them was opened for this page.

## Original software

Saved from the maker's site in 2006:

- EnVideo 2, in the folder of release 7.6.6: [Windows](http://web.archive.org/web/20060315065717/http://www.ensight.com/pub/LEGACY_RELEASE766/envideo2/machines/envideo2.exe), [Mac](http://web.archive.org/web/20060315070350/http://www.ensight.com/pub/LEGACY_RELEASE766/envideo2/machines/envideo-2.dmg), [Linux](http://web.archive.org/web/20060315070047/http://www.ensight.com/pub/LEGACY_RELEASE766/envideo2/machines/linux_2.4.tar.gz), [SGI](http://web.archive.org/web/20060315070503/http://www.ensight.com/pub/LEGACY_RELEASE766/envideo2/machines/sgi_6.5.tar.gz) and other Unix systems
- The viewers of EnSight 8.0: [Windows](http://web.archive.org/web/20060315004209/http://www.ensight.com/products/viewers/cei80-viewers-win.exe) and [Mac](http://web.archive.org/web/20060315010645/http://www.ensight.com/products/viewers/cei80-viewers-mac.dmg). EnVideo 8 should be among them, since its examples lie in the same place; that was not checked
- [CEI_EVO_DSPlugin_Inst.exe](http://web.archive.org/web/20060315060857/http://www.ensight.com/FAQ/CEI_EVO_DSPlugin_Inst.exe) (Windows), by its name the plug-in for DirectShow
- The plug-ins for QuickTime, from the [downloads page](http://web.archive.org/web/20080704170655/http://www.ensight.com/downloads/cat_view-6.html): [for Windows, with the one for DirectShow](http://web.archive.org/web/20061111013544/http://www.ensight.com/downloads/doc_download-20.html) and [for the Mac](http://web.archive.org/web/20070212000159/http://www.ensight.com:80/downloads/doc_download-21.html)

None of them was opened for this page.

## Related formats

- [EnSight Gold and EnSight6 data](../e/ensight-gold.md): the data files of the same program

## Technical specification

The maker's page of 2006 offers an open source library that writes `.evo` files. A [saved copy](http://web.archive.org/web/20061111013539/http://www.ensight.com/downloads/doc_download-18.html) was found, but not opened for this page.

## Open questions and notes

- Read the saved `.evo` library. Its source code should describe the format.
- [EnVideo 8.0 for the Mac](https://en.freedownloadmanager.org/Mac-OS/amp/EnVideo-FREE.html) is listed at a download site as freeware. The download was not tried.

## Sources

- Players for three systems: [a message of September 2009](https://lists.freebsd.org/pipermail/freebsd-questions/2009-September/205876.html)
- [Konvertor's list of video formats](https://www.logipole.com/formats-v-en.htm)
- [EnVideo](http://web.archive.org/web/2006id_/http://www.ensight.com/envideo.html)
- [EnSight 8.2 Interface Manual](https://dav.lbl.gov/archive/NERSC/Software/ensight/docs82/InterfaceManual.pdf)
- [EVO Animation File Library](http://web.archive.org/web/20080704170655/http://www.ensight.com/downloads/doc_details-18.html)
- [CEI downloads, Libraries and Plugins](http://web.archive.org/web/20080704170655/http://www.ensight.com/downloads/cat_view-6.html)
- Date: [EnVideo, January 2001](http://web.archive.org/web/20010127003500/http://www.ensight.com:80/envideo.html), archived copy
