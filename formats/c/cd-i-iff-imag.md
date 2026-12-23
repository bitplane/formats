---
id: cd-i-iff-imag
name: "CD-I IFF IMAG"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Philips CD-i"]
developers: []
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "CD-I IFF IMAG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cdiIFFImage"]
opened_by: "nothing found"
status: draft
needs: ["versions", "original software", "reverse engineering"]
---

# CD-I IFF IMAG

CD-I IFF IMAG refers to a raster graphics format associated with the [CD-i](https://fileformats.archiveteam.org/wiki/CD-i) CD format. It was designed by a group of CD-i developers, and is not part of the CD-i standard.

It uses the [IFF](https://fileformats.archiveteam.org/wiki/IFF) container format.

## How to recognise it

Files start with ASCII "`FORM`", and have "`IMAGIHDR`" at offset 8.

Names other tools give it: `CD-I IFF Image`, `IFF data, CD-i image`, `deark: cdi_imag`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark | partial |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://github.com/HoldcroftJ/os9_68k_sdk_v12/> → [iff_imag.c](https://github.com/HoldcroftJ/os9_68k_sdk_v12/blob/master/SRC/MAUI/DEMOS/LIBSRC/IFF/iff_imag.c)
- [deark](https://entropymine.com/deark/) (limited support)

## Documentation

- [OS-9/IFF Support Library](http://www.icdia.co.uk/authoring/IFF.docs.pdf)

```
Initial reverse engineering (sample file 0000_FORM.IFF):

500x191 4 bit indexed color
252 byte wide lines (two padding bytes per line)

Color Palette

0: #B4A0A0
1: #A09090
2: #907878
3: #786060
4: #604848
5: #482D2D
6: #2D1010
7: #10BF9F
8: #5F6E5C
9: #373B66
A: #8F243F
B: #59C040
C: #406E25
D: #254944
E: #415400
F: #00BC04

First Line Offset at  0x00000066
Second Line Offset at 0x00000162
```

- Notes: OS-9/IFF Support Library document

## Samples

- [dexvert samples: cdiIFFImage](https://sembiance.com/fileFormatSamples/image/cdiIFFImage/)

## Original software

- Where: no copy found by title on archive.org
- Best starting point available: only sample files
- Remark: a CD-i source kit named on the wiki has a decoder, but GitHub has blocked that repository

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the CD-i Emulator author announced in May 2025 an LGPL 2.1 source release that decodes all CD-i image formats, plus a converter (cdiconv)
- the release itself was not confirmed
- Other work: PNGCrushCS open issue #798 (CD-i IFF IMAG)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CD-I_IFF_IMAG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CD-I_IFF_IMAG), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 156
- <http://www.icdia.co.uk/authoring/IFF.docs.pdf> data/p3/obtain/hits.json
- <https://cdibits.blogspot.com/2025/05/preparing-for-cd-i-audiovideo-decoder.html>
