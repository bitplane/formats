---
id: alps-md
name: "Alps MD printer raster"
also_known_as: ["Alps Micro Dry printer data"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Alps"]
first_released: "<=1998"
date_basis: "sourced limit: the maker's driver disc of 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "software that opens it"]
---

# Alps MD printer raster

Print data of the Alps MD ("Micro Dry") printers. They print with ribbons, also in white, gold, silver and other metal colours. The file is the list of commands that the printer gets: a whole page for the first ribbon, then the whole page again for the next one.

## How to recognise it

Commands begin with `ESC *`, `ESC &` or `ESC 1A`, followed by numbers in binary form. In [PCL](../p/pcl-raster-printer-command-language.md), which looks similar, the numbers are digits.

## Versions and variants

| Printers | Rows |
|---|---|
| MD-1300, MD-2000, MD-2010, MD-4000 and others of that kind | packed with PackBits, command `W` |
| MD-5000 | plain, with a number of bytes to skip at the left, command `T` |

The manual of the driver `md2k` says that the MD-5000 also prints the older kind.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevmd2k.c) | writes it (devices `md2k`, `md5k`, `md50Mono`, `md50Eco` and `md1xMono`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevmd2k.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevmd2k.c): colour driver by Masakazu Higaki
- [gdevalps.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevalps.c): an older driver for black alone. Its author writes that there was no reference of the printer commands, so many details were not clear.
- [gdevmd2k.txt](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/doc/gdevmd2k.txt): notes on the driver, in Japanese

## Samples

None recorded yet.

## Original software

- [Installation disc for the MD-5000, version 2.0](https://archive.org/details/alps-installation-disc-md-5000-ver-2.0) (1998), Windows and Mac
- [USB setup disc for the MD-1000, MD-1300 and MD-5000](https://archive.org/details/alps-usb-setup-disc-md-1000md-1300md-5000) (1998)
- [Demonstration disc of the MD-1000](https://archive.org/details/ALPSMicroMD1000Demonstration) (1997)

None of them was opened for this page.

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): HP's commands, which these resemble
- [Mitsubishi S340-10 printer raster](../m/mitsubishi-s340-10-printer-raster.md): another printer that gets one page per ink

## Technical specification

From the two Ghostscript drivers. Numbers of 2 bytes, written `nn`, have the low byte first. Bytes written with digits here are single bytes with that value.

| Command | Meaning |
|---|---|
| `ESC e` | reset |
| `ESC & l nn H`, `.. M`, `.. A` | paper feed, paper type, paper size |
| `ESC & l nn P` | height of the picture in dots |
| `ESC * r n U` | colours: 0 one ink, 1 "eco black", 4 or 8 full colour |
| `ESC * t n R` | resolution: 2 = 300 dpi, 3 = 600 dpi, 4 = 1200 × 600 dpi |
| `ESC 1A c f r` | choose the ribbon *c*; on the MD-5000 *f* is 80 (hex) for the last one |
| `ESC * b nn Y` | go down *nn* empty rows |
| `ESC * b nn W` | one packed row of *nn* bytes |
| `ESC * b nn T` | one plain row: 2 bytes with the number of bytes to skip at the left, then *nn* bytes |
| `ESC 1A 00 00 0C` | back to the top of the page for the next ribbon |
| 0C (hex) | end of the page |

A row has one bit for each dot. The highest bit is the left dot, and 1 is a dot of ink.

**A packed row** has two kinds of code. A byte *n* of 0 to 127 is followed by *n* + 1 bytes to copy. After 128 to 254, the next byte stands 257 − *n* times. The older driver uses no value below 129 for this, the newer one also 128, for 129 equal bytes.

**Ribbons**: 0 black, 1 cyan, 2 magenta, 3 yellow, 4 gold, 5 metallic red, 6 metallic blue, 7 silver, 8 to 10 black, red and blue of a kind the driver calls "rebeca", 11 white, 14 glossy finish, 22 "eco black". The driver sends cyan, magenta, yellow and black in this order.

## Open questions and notes

- The bytes at the start and end of a job differ between the two drivers. Which of them the printer needs is not known.
- An old list of the program Image Alchemy names "ALPS" as an output format. Whether it means these printers is not known.

## Sources

- Date: [driver disc for the MD-5000, 1998](https://archive.org/details/alps-installation-disc-md-5000-ver-2.0)
- [gdevalps.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevalps.c)
- [gdevmd2k.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/gdevmd2k.c)
- [gdevmd2k.txt](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/doc/gdevmd2k.txt)
