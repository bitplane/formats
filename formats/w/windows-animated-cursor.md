---
id: windows-animated-cursor
name: "Windows Animated Cursor"
also_known_as: ["ANI"]
kinds: ["icon or cursor"]
extensions: ["ani"]
mime_types: ["application/x-navi-animation"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Windows Animated Cursor"
  pronom: ["fmt/386"]
  wikidata: []
  loc: []
  dexvert: ["ani"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# Windows Animated Cursor

Moving mouse pointers for Windows. Windows NT 3.5 was the first version that could show them.

## How to recognise it

Files begin with `'R' 'I' 'F' 'F' ?? ?? ?? ?? 'A' 'C' 'O' 'N'`.

Names other tools give it: `Windows Animated Cursor`, `Generic RIFF file ACON`, `deark: riff (Windows animated cursor)`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ACON | April 1993 | Microsoft registers the file type | [Wikipedia: ANI](https://en.wikipedia.org/wiki/ANI_%28file_format%29) |
| Windows Vista | not found | Frames in 32-bit colour, with several sizes in each | as above |
| Any | not given | [fmt/386](https://pronom.nationalarchives.gov.uk/fmt/386) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| gdk-pixbuf | reads the animation, with title and author |
| abydos | reads |
| PNGCrushCS | reads and writes; does not say where its layout comes from |
| deark | takes out the single frames |
| IrfanView | reads, by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [GFF Format Summary: Microsoft RIFF](https://web.archive.org/web/20130530192915/http://oreilly.com/www/centers/gff/formats/micriff) (from archive.org)
- [Wikipedia article](https://en.wikipedia.org/wiki/ANI_%2528file_format%2529)

## Samples

- <http://cd.textfiles.com/desktopworks/CURSORS/>
- <http://www.anicursor.com/diercur.html>
- [dexvert samples: ani](https://sembiance.com/fileFormatSamples/image/ani/)

## Original software

None recorded yet.

## Related formats

- [CUR](../c/cur.md) and [ICO](../i/ico.md): the formats of the single frames

## Technical specification

From Wikipedia and gdk-pixbuf's source. The file is a RIFF file, made of named blocks:

- `anih` is the header, nine numbers of 4 bytes, low byte first: its own length (36), number of frames, number of steps, four numbers that aren't used (width, height, bits per pixel, planes), how long each step is shown in 60ths of a second, and flags. Bit 0 of the flags says that the frames are complete cursor files and must be set; bit 1 that there is a `seq ` block.
- `rate`, which can be missing, gives a time for each step, 4 bytes each. `seq ` has the number of the frame for each step, 4 bytes each, counted from 0. Without it the frames are shown in the order of the file.
- `LIST` `fram` holds the frames as blocks named `icon`. Each is a complete [CUR](../c/cur.md) or [ICO](../i/ico.md) file.
- `LIST` `INFO` can give a title and an author.

## Open questions and notes

- Older descriptions also speak of frames as plain pixels. Wikipedia says, without a source, that no version of Windows accepts them.

## Sources

- Date: <https://en.wikipedia.org/wiki/ANI_(file_format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_Animated_Cursor), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Ani`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Ani)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 475
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 33
- [gdk-pixbuf: `io-ani.c`](https://gitlab.gnome.org/GNOME/gdk-pixbuf/-/blob/master/gdk-pixbuf/io-ani.c)
