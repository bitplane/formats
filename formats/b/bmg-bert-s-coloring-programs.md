---
id: bmg-bert-s-coloring-programs
name: "BMG (Bert's Coloring Programs)"
also_known_as: ["BMG"]
kinds: ["raster"]
extensions: ["bmg", "ibg"]
mime_types: []
platforms: ["DOS"]
developers: ["Theron Wierenga"]
first_released: "~1993"
date_basis: "estimate, with a sourced limit of <=1993"
registry_ids:
  just_solve: "BMG (Bert's Coloring Programs)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bertsColoringPrograms"]
opened_by: "open tool"
status: researched
needs: []
---

# BMG (Bert's Coloring Programs)

BMG is a raster graphics format associated with a set of DOS programs for children collectively described as Bert's Coloring Programs. There is also at least one non-"Bert" program that uses BMG format. The programs were developed by Theron Wierenga.

A BMG file is structured as a standard [PCX](../p/pcx.md) file, always 560×480 pixels, but unfortunately its colors are not interpreted in the standard way.

## How to recognise it

For what it's worth, it seems possible to distinguish BMG from other PCX files, with good reliability. The first 16 bytes of a BMG file, and the 10 bytes at offset 64, are probably always the same, and some of the fields there are fairly distinctive. And there are probably only a few possibilities for the 48-byte pseudo-palette at offset 16.

Names other tools give it: `Zsoft Paintbrush :bmg:`, `deark: berts_bmg`.

## Versions and variants

The palette differs by program and version, but the layout is the same.

## What opens it

| Program | What it does |
|---|---|
| deark | separate converter: rewrites the file as ordinary PCX; the palette is known only for the pictures shipped with the programs |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- Bert's etc. (selected releases)
  - [Bert's African Animals v3.0](http://cd.textfiles.com/ccbcurrsh1/games/bertaf30.zip)
  - [Bert's African Animals v3.2](http://cd.textfiles.com/ccbcurrsh1/games/baacc32.zip)
  - [Bert's African Animals v4.6](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/EDUCATE/BERTAA46.ZIP)
  - [Bert's Christmas v3.2](http://cd.textfiles.com/ccbcurrsh1/games/bccc32.zip)
  - [Bert's Christmas v4.6](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/EDUCATE/BERTCA46.ZIP)
  - [Bert's Dinosaurs v3.2](http://cd.textfiles.com/ccbcurrsh1/games/bdcc32.zip)
  - [Bert's Dinosaurs v4.6](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/EDUCATE/BERTDA46.ZIP)
  - [Bert's Dinosaurs for Windows v5.0](http://cd.textfiles.com/pier10/048/bertwn50.zip) (for reference)
  - [Bert's Prehistoric Animals v3.0](http://cd.textfiles.com/ccbcurrsh1/games/bertpa30.zip)
  - [Bert's Prehistoric Animals v3.2](http://cd.textfiles.com/ccbcurrsh1/games/bpacc32.zip)
  - [Bert's Prehistoric Animals v4.6](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/EDUCATE/BERTPA46.ZIP)
  - [Bert's Whales and Dolphins v3.0](http://cd.textfiles.com/ccbcurrsh1/games/bertwd30.zip)
  - [Bert's Whales and Dolphins v3.2](http://cd.textfiles.com/ccbcurrsh1/games/bwdcc32.zip)
  - [Bert's Whales and Dolphins v4.6](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/EDUCATE/BERTWA46.ZIP)
  - [Rachel's Fashion Dolls 2.6](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/EDUCATE/DOLLA26.ZIP)

## Documentation

- [ArchiveTeam wiki: BMG](https://fileformats.archiveteam.org/wiki/BMG_(Bert%27s_Coloring_Programs))

## Samples

- Each release includes an example .BMG file, and an .IBG file (same format, for internal use).
- [dexvert samples: bertsColoringPrograms](https://sembiance.com/fileFormatSamples/image/bertsColoringPrograms/)

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): the format it is built on

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

Programs known to use BMG:
- Bert's African Animals
- Bert's Christmas
- Bert's Dinosaurs
- Bert's Prehistoric Animals
- Bert's Whales and Dolphins
- Rachel's Fashion Dolls

Similar programs by the same author that do not use BMG format include Bert's Dinosaurs v5.0 for Windows, and Peter's Warbirds / Peter's Airplanes.

Each program uses a fixed 16-color palette, but the palette differs by program and version. The correct palette is usually not written to the file (one exception seems to be Bert's Christmas v3.2). The palette in the file may be all-black, or may just be wrong.

You can save an image using one program, then load it into a different program, and in many cases its colors will be different.

(Sure, changing colors is the point of this type of software. But this isn't a great way to do it.)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BMG_(Bert's_Coloring_Programs)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BMG_(Bert%27s_Coloring_Programs)), CC0
- [deark: `modules/pcx.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcx.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 69
