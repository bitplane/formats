---
id: livepix-lpi
name: "LivePix and Live Picture project (LPI, FITS)"
also_known_as: ["LPI", "Live Picture FITS"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["lpi", "fit"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Live Picture"]
first_released: "<=1995"
date_basis: "sourced limit: a book of 1995 names the FITS files of Live Picture"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "versions"]
---

# LivePix and Live Picture project (LPI, FITS)

The project file of LivePix, a program of the 1990s for making cards, albums and other things from photos. A project is made of photos, text and drawings. The older Live Picture for the Macintosh kept its edits in a file of the same kind and called it FITS, which has nothing to do with the [FITS](../f/flexible-image-transport-system.md) of astronomy. The company MGI later used LPI in its program PhotoSuite.

## How to recognise it

TrID knows the file of LivePix 2.5 from 203 examples:

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `46 49 54 53 33 30 30 34 00` | `FITS3004` and a zero |
| 12 | `56 45 52 53 30 30 30 31` | `VERS0001` |

After that comes the text `FITS file from LivePicture 2.5 or Shasta 1.0`. A FITS file of astronomy begins with `SIMPLE`.

## Versions and variants

| Ending | Program |
|---|---|
| `.lpi` | LivePix, and the PhotoSuite of MGI whose guide is dated 1996 to 2000 |
| `.fit` | Live Picture 2.5 and earlier. The guide of PhotoSuite calls it "equivalent" to LPI |

Later versions of PhotoSuite have [other project files](../p/photosuite-project.md).

## What opens it

| Program | What it does |
|---|---|
| LivePix (Windows and Macintosh, closed) | the program itself |
| MGI PhotoSuite (closed) | opens and saves LPI, and opens the FITS files of Live Picture 2.5 and earlier, says its guide |

No open reader was found.

## Documentation

- [MGI PhotoSuite User Guide](https://archive.org/details/Macintosh_Garden_Manuals_2024_U_V), in the file `USERGUIDE`: names both kinds, without a layout
- [Guide to desktop publishing](https://archive.org/details/guidetodesktoppu02edcavu_x0f4) (1995) names FITS as the format under Live Picture. Only the lines that the search of archive.org shows were read

## Samples

- [LivePix Deluxe 2.0](https://archive.org/details/LIVEPIX2.0): 158 `.LPI` files in the folder `PROJECTS`. They were not opened

## Original software

- [LivePix Deluxe 2.0](https://archive.org/details/LIVEPIX2.0) (1998)
- [LivePix Deluxe 2.0, trial version](https://archive.org/details/LivePix_Deluxe_2.0_Trial_Version_1998) (1998)
- [LivePix Special Edition](https://archive.org/details/livepix_se) (1996), a disc from Toshiba for Windows 95 and the Macintosh
- [LivePix from Lexmark](https://archive.org/details/livepix_202301) (1996)
- [Looney Photo Print Studio](https://archive.org/details/livepix_202505) (1998), a special edition of LivePix

None of them was opened for this page.

## Related formats

- [IVUE (Live Picture)](../i/ivue.md): the pictures of Live Picture
- [FlashPix](../f/flashpix.md): the picture format that followed IVUE
- [PhotoSuite Project](../p/photosuite-project.md): the later projects of PhotoSuite

## Technical specification

Only the first bytes and some names inside are known. TrID found the names `IVUT0001`, `LAYF0002`, `LAYG0002` and `OBSD0003` in all its examples. They look like names of blocks with a version number, but no description was found.

## Open questions and notes

None recorded yet.

## Sources

- [TrID](https://mark0.net/soft-trid-e.html): the definition `lpi-livepix.trid.xml`
- [LivePix Deluxe 2.0](https://archive.org/details/LIVEPIX2.0): the list of its files
- [MGI PhotoSuite User Guide](https://archive.org/details/Macintosh_Garden_Manuals_2024_U_V)
- [Guide to desktop publishing](https://archive.org/details/guidetodesktoppu02edcavu_x0f4)
