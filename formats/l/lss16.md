---
id: lss16
name: "LSS16"
also_known_as: []
kinds: ["raster"]
extensions: ["lss", "16"]
mime_types: []
platforms: []
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "LSS16"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lss16"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# LSS16

LSS16 is a 16-color raster image format. It is associated with the SYSLINUX Linux bootloader software, which is a part of the Syslinux Project.

## How to recognise it

File begin with bytes `3D F3 13 14`.

Names other tools give it: `LSS16 SYSLINUX Splash image`, `SYSLINUX' LSS16 image data`, `deark: lss16`, `LSS16 :lss:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: its source unpacks the runs into 16 colours |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- SYSLINUX includes Perl scripts named `ppmtolss16` and `lss16toppm`, which can convert to and from the format.
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [SYSLINUX](http://www.syslinux.org/wiki/index.php/SYSLINUX)
- [The Syslinux Project](http://www.syslinux.org/wiki/index.php/The_Syslinux_Project)

## Samples

- [dexvert samples: lss16](https://sembiance.com/fileFormatSamples/image/lss16/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LSS16), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 246
