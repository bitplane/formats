---
id: datashow-gra
name: "DataShow GRA"
also_known_as: []
kinds: ["raster"]
extensions: ["gra"]
mime_types: []
platforms: ["DOS"]
developers: ["René Michael Plambek"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "DataShow GRA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dataShowGraphic"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# DataShow GRA

DataShow GRA is a raster graphics format associated with DataShow. DataShow is a presentation and multi-purpose graphics application for DOS, developed by René Michael Plambek.

GRA is a somewhat crude non-compressed format, apparently for a full-screen image.

See also [DataShow Sprite](../d/datashow-sprite.md).

## How to recognise it

A GRA file can perhaps be identified using the file size, and the first 3 or 4 bytes of the file. Note that the first two bytes are the image width, minus 1.

[The information in this table was derived from minimal testing, and may be incomplete.]

| Mode | File size | First 4 bytes |
|---|---|---|
| CGA - 320x200 | 16006 | `3f 01 c7 00` |
| EGA1 - 640x200x16 | 64006 | `7f 02 c7 00` |
| EGA2 - 640x350x16 | 112012 | `7f 02 c8 00` |
| VGA1 - 640x480x16 | 153618 | `7f 02 c8 00` |
| VGA2 - 320x200x256 | 64006 | `3f 01 c7 00` |
| SVGA1 - 640x400x256 | 256024 | `7f 02 64 00` |
| SVGA2 - 640x480x256 | 307230 | `7f 02 64 00` |
| SVGA3 - 800x600x16 | 240024 | `1f 03 96 00` |
| SVGA4 - 800x600x256 | 480048 | `1f 03 4b 00` |
| SVGA5 - 1024x768x16 | 393258 | `ff 03 7d 00` |
| SVGA6 - 1024x768x256 | 786510 | `ff 03 3c 00` |

## Versions and variants

The file carries no version. It differs by screen mode; the table above lists the eleven modes with their sizes.

## What opens it

| Program | What it does |
|---|---|
| DataShow and DataShow Pro (DOS) | original program: reads the format in its Draw Center |
| abydosconvert | decodes the picture: treats every file as 16 colours in four planes, so the 256-colour and CGA modes are not covered; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [show15.zip](http://cd.textfiles.com/daytime/003a/show15.zip) → PROMOTE1.GRA (CGA mode)
- [show70.zip](http://cd.textfiles.com/cream/cream09/screen/show70.zip) → PROMOTE1.GRA (EGA1 mode)
- [dexvert samples: dataShowGraphic](https://sembiance.com/fileFormatSamples/image/dataShowGraphic/)

## Original software

René Michael Plambek's DataShow for DOS, from the ArchiveTeam wiki's list:

- [DataShow v1.5B](http://cd.textfiles.com/daytime/003a/show15.zip) (1991-06), [v2.5A](http://cd.textfiles.com/nightowl/nopv07/013A/SHOW25A.ZIP) (1992-03), [v4.3A](http://cd.textfiles.com/cream/cream05/screen/show43a.zip) (1994-06), [v5.0A](http://cd.textfiles.com/cream/cream06/screen/show50a.zip) (1994-11), [v7.0A](http://cd.textfiles.com/cream/cream09/screen/show70.zip) (1995-08)
- [DataShow Pro 1.0A](http://cd.textfiles.com/cream/cream11/cream11-02/extra_2/dshow10.zip) (1995-10), [Pro 1.4A](http://cd.textfiles.com/simtel/simtel9703/disk1/DISC1/MMEDIA/DSHOW14A.ZIP) (1996-03)

## Related formats

- [DataShow screen](../d/datashow-screen.md): text screen from the same program
- [DataShow Sprite](../d/datashow-sprite.md): small animated pictures from the same program

## Technical specification

Not written yet.

Little-endian, uncompressed. The 16-colour layout, from abydos:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | width minus 1 |
| 2 | 2 | height minus 1 |
| 4 | | pixels: for each row, four bitplanes one after another, highest plane first |

- There is no palette in the file; abydos uses the standard 16 PC colours.
- In the larger modes the second field is smaller than the real height (for example 201 for 640 by 480), and the files are a few bytes longer than one picture needs. That would fit a picture saved in several strips, each with its own header, but this has not been checked.

What the ArchiveTeam wiki says:

### Discussion

Here's a way to view a GRA file in DataShow Pro v1.4A (assumes you have a way to run DOS software):
- Figure out what mode the GRA file uses (see the Identification section of this page).
- Put the file in the same directory as SHOW.EXE (not required, but simpler).
- Run SHOW.EXE.
- At the main menu, press F9 (Setup).
- Use up/down arrow keys to move the cursor to the "Default Graphics mode" item.
- Use "+"/"-" keys to select the correct graphics mode, then press F10.
- At the main menu, press F4 (Draw).
- At the Draw Center menu, press F9 (Setup).
- Use up/down arrow keys to move the cursor to the "Graphics type" item.
- Use "+"/"-" keys to select "GRA" format, then press F10.
- Press F2 (Files).
- Use arrow keys to select "Load file", and press Enter.
- Type the filename, and press Enter. Dismiss the message.
- At the Draw Center menu, press F4 ("Draw"). The image should be displayed. Press F10 when done.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DataShow_GRA>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DataShow_GRA), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [abydos 0.2.12](http://snisurset.net/code/abydos/files/abydos-0.2.12.tar.xz), `plugins/datashow.c`
