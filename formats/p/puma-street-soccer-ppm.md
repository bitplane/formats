---
id: puma-street-soccer-ppm
name: "Puma Street Soccer PPM"
also_known_as: []
kinds: ["raster"]
extensions: ["ppm"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "Puma Street Soccer PPM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pumaStreetSoccerPPM"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Puma Street Soccer PPM

Puma Street Soccer is a video game developed by Pixelstorm. It has an associated .PPM texture graphics format.

P.S.S. PPM is a variant of [Netpbm binary PPM (P6)](https://fileformats.archiveteam.org/wiki/Netpbm_formats) format.

It's not certain that this format is specific to Puma Street Soccer, but no other use has been found.

## How to recognise it

Files start with ASCII "`PX`", followed by a newline (`0x0a`).

In practice, the second line always seems to be a comment line. The following examples have been observed:

 # Created by Paint Shop Pro
 # Created by Paint Shop Pro 5
 # Created by Jasc BatchMaster
 # Created by Jasc Image Robot

It seems likely that these comments are misleading.

Names other tools give it: `Puma Street Soccer PPM bitmap`, `deark: pss_ppm (PSS PX)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: "an encrypted variant of PPM", signature PX |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- Puma Street Soccer 1.1 demo for Windows 95: [PC Action Issue 80](https://archive.org/details/PC_Action_Issue_80_Estate_1999) → Puma Street Soccer/DATA1.CAB → Program_Executable_Files/data/texture_3d/...
- [DiscMaster search](https://discmaster.textfiles.com/search?detection=50580a2320*&sortBy=b3sum&showItemName=showItemName)
- [dexvert samples: pumaStreetSoccerPPM](https://sembiance.com/fileFormatSamples/image/pumaStreetSoccerPPM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

P.S.S. PPM is structurally the same as Netpbm PPM, except that the signature is "`PX`" instead of "`P6`".

The images are lightly encrypted with a repeating 255-byte xor key. The key can be found in some files that have a sufficient number of consecutive black pixels (such as the end of [this file](https://discmaster.textfiles.com/view/22881/PC%20Action%20Issue%2080%20(Estate%201999).ISO/puma%20street%20soccer/data1.cab/Program_Executable_Files/data/texture_3d/Creol/_Thand_s.ppm)), or generated. The first key byte is 0xb5. To derive the next byte, right-shift the current byte by 1 bit, then if the bit that was shifted off was 1, xor with 0xb8.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Puma_Street_Soccer_PPM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Puma_Street_Soccer_PPM), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
