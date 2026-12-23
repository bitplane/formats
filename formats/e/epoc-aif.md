---
id: epoc-aif
name: "EPOC AIF"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["aif"]
mime_types: []
platforms: ["Psion"]
developers: ["Psion"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1989"
registry_ids:
  just_solve: "EPOC AIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# EPOC AIF

AIF (Application Information File) holds the icon and name of a program on Psion's EPOC system and its successor, Symbian. It is sometimes used just for icons.

## How to recognise it

Some AIF files begin with bytes `37 00 00 10 6a 00 00 10`.

Others apparently begin with `37 00 00 10 38 3a 00 10`.

## Versions and variants

Two signatures are known; what differs was not found.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: takes out the icons |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- <http://www.pscience5.net/colouricons.htm> → ColourIcons_*.zip
- Some AIF files can be found on [this Psion CD](http://cd.textfiles.com/psion/disk1/).
- [Icons-pack5.zip](http://theripper.uiwap.com/files/Icons-pack5.zip)
- [dexvert samples: epocAIF](https://sembiance.com/fileFormatSamples/archive/epocAIF/)

## Original software

None recorded yet.

## Related formats

- [EPOC MBM](../e/epoc-mbm.md), [EPOC Sketch](../e/epoc-sketch.md): the pictures inside are stored the same way

## Technical specification

What the ArchiveTeam wiki says:

### Format

The images use the same internal data structure (sometimes called "Paint Data Section") as [EPOC MBM](../e/epoc-mbm.md) and [EPOC Sketch](../e/epoc-sketch.md), but other parts of the format are different. Each icon is composed of two images: a foreground image, and a transparency mask.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/EPOC_(operating_system)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EPOC_AIF), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (EPOC/Symbian Application Info)
