---
id: pagerender-3d-object
name: "PageRender 3D object"
also_known_as: ["Page Render 3D object"]
kinds: ["3D model or scene"]
extensions: ["facet", "fac"]
mime_types: []
platforms: ["Amiga"]
developers: ["Mindware International"]
first_released: "<=1989"
date_basis: "sourced limit: a magazine that announces the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "specification", "samples", "reverse engineering"]
---

# PageRender 3D object

Objects of PageRender 3D, a program for the Amiga that makes 3D pictures and animations. It is driven by commands and scripts, and can also make shapes from mathematical functions.

## How to recognise it

TrID has a definition for a "PageRender3D facet/object" with the ending `.facet`: the file starts with the text `facet   cart   `, and the words `AXIS  THETA` and `CENTER` stand in it. It was made from 82 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PageRender 3D (Amiga, closed), by Michael Abrams | the program itself |
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (Windows, closed) | reads and writes the files, with the ending `.fac` |
| VS2PR 1.0 (Amiga, closed), by Syd Bolton | turns objects of VideoScape 3D into PageRender 3D and back, with their colours. It can also change their size, and work on many files at once |

## Documentation

No description was found.

- [Readme of VS2PR](https://aminet.net/gfx/conv/vs2pr.readme) at Aminet: what the converter does
- [Amiga World, March 1991](https://archive.org/details/amiga-world-1991-03), page 36: Phil Fitzpatrick on working with PageRender 3D
- [Antic's Amiga Plus, February/March 1990](https://archive.org/details/Antics_AMIGA_Plus_Volume_1_Number_6_1990-02_Antic_Publishing_US): review of version 1.0
- [Amiga World, December 1989](https://archive.org/details/amiga-world-1989-12): review by Gene Brawn
- [Amiga Kickstart, October 1989](https://archive.org/details/amiga-kickstart-89-10): an article on the program, in German

## Samples

None recorded yet.

## Original software

- [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive has the two disks of PageRender3D (1989)
- [VS2PR](https://aminet.net/gfx/conv/vs2pr.readme) at Aminet, the converter

None of them was opened for this page.

## Related formats

- [VideoScape 3D object (GEO)](../v/videoscape-3d-geo.md): objects of another Amiga program. VS2PR goes both ways between the two

## Technical specification

The layout isn't described anywhere that was found. By TrID's definition the file is text, at least at the start. VS2PR and the known format of [VideoScape](../v/videoscape-3d-geo.md) can help somebody who wants to work it out.

## Open questions and notes

- The program's manual wasn't found.

## Sources

- Date and maker: [Amiga World, February 1989](https://archive.org/details/amiga-world-1989-02)
- [Antic's Amiga Plus, February/March 1990](https://archive.org/details/Antics_AMIGA_Plus_Volume_1_Number_6_1990-02_Antic_Publishing_US): review of version 1.0, which names the author
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PageRender3D facet/object)
- [Readme of VS2PR](https://aminet.net/gfx/conv/vs2pr.readme)
- [Amiga World, March 1991](https://archive.org/details/amiga-world-1991-03)
- `.fac`: [formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
