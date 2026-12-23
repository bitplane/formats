---
id: award-bios-logo
name: "Award BIOS logo"
also_known_as: []
kinds: ["raster"]
extensions: ["epa", "bmp"]
mime_types: []
platforms: ["PC"]
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Award BIOS logo"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["epa"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Award BIOS logo

Award BIOS logo (also known as EPA or AWBM) is a family of image formats associated with Award BIOS firmware. These formats are used by those who wish to change the image shown on the boot screen of certain computers. The default image is usually an "Energy Star" logo.

## How to recognise it

Names other tools give it: `Award Bios Logo :epa:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| RECOIL | decodes the picture: old .epa with a cell map, and the AWBM kind |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [AWBMTools](http://www.blackfiveservices.co.uk/awbmtools.shtml) - Has source code to read and write (some) v2 files
- [Deark](http://entropymine.com/deark/)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [EPACoder 1.52](https://web.archive.org/web/20080203033307/<http://www.biosmods.com/download.php)>

## Documentation

- [Award BIOS logo format (v1)](http://www.icehouse.net/ddawson/awardepa.html)

### More links

- [Changing the EPA logo in Award BIOS](http://www.drunkardswalk.dk/bios/Bioslogo.html)
- [Customize your BIOS Logos! (EPACoder 1.52, CBROM, Uniflash)](https://www.vogons.org/viewtopic.php?t=91378)

## Samples

- [EPA Download](http://www.juggernaut.de/seiten/pcfun/bios/epadownload.htm)
- <http://whatis.rest7.com/how-to-open-epa-file>
- [dexvert samples: epa](https://sembiance.com/fileFormatSamples/image/epa/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

There are at least two main versions of the format, sometimes called "version 1" and "version 2". Additionally, different versions of the BIOS have different restrictions on the size of the image, etc. There is evidence that different BIOS versions may even render the same file differently.

#### Version 1

Version 1 images are rendered in text mode, by customizing the character graphics. Consequently, each 8×14 cell of pixels can only use two different colors.

There is no identifying signature, but most files begin with `11 06` or `11 09`, based on the usual dimensions of the image in cells.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Award_BIOS_logo), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 85
- [recoil: `recoil.fu` line 20743](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20743)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 61
