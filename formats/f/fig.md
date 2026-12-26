---
id: fig
name: "Fig"
also_known_as: []
kinds: ["vector"]
extensions: ["fig"]
mime_types: []
platforms: ["Unix", "X Window System"]
developers: ["Supoj Sutanthavibul"]
first_released: "1985"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "Fig"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fig"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Fig

Fig is the text format of Xfig, a drawing program for Unix. Its companion fig2dev turns Fig files into other formats, for example for use in LaTeX documents. Fig files are mostly shapes, but can also place pictures.

## How to recognise it

Files begin with ASCII characters "`#FIG`". (May not apply to very old versions.)

Names other tools give it: `FIG image text`, `FIG vector drawing`, `image/x-xfig`.

## Versions and variants

The version number is in the first line of the file. fig2dev reads versions 1.3 to 3.2. The program dates from 1985; dates for the versions of the file were not found.

## What opens it

| Program | What it does |
|---|---|
| Xfig | original program: reads and writes |
| fig2dev | converts versions 1.3 to 3.2 to many other formats |
| WinFIG (Windows, shareware) | a program like Xfig (Wikipedia) |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The Xfig source code has descriptions of several versions of the format, in the folder `doc`

### More links

- [Xfig on SourceForge](https://sourceforge.net/projects/mcj/)
- [Xfig on Wikipedia](https://en.wikipedia.org/wiki/Xfig)

## Samples

- The Xfig source distribution includes many Fig files, in the "Libraries" directory.
- [dexvert samples: fig](https://sembiance.com/fileFormatSamples/image/fig/)

## Original software

- [Xfig and fig2dev](https://sourceforge.net/projects/mcj/), Unix, source code; writes the format

## Related formats

None recorded yet.

## Technical specification

A text file. The first line has the version, such as `#FIG 3.2`. For the rest, see the description in the Xfig source code.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Xfig>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fig), CC0
- Date: [Wikipedia: Xfig](https://en.wikipedia.org/wiki/Xfig) (first release of the program)
