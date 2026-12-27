---
id: pc-quilter-path
name: "PC Quilter path (TXT)"
also_known_as: []
kinds: ["vector"]
extensions: ["txt"]
mime_types: []
platforms: ["Windows"]
developers: ["Quilting Technologies"]
first_released: "<=2002"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# PC Quilter path (TXT)

A path for PC Quilter, a computer by [Quilting Technologies](http://web.archive.org/web/20090721041356/http://www.pcquilter.com:80/history.htm) that has driven quilting machines since 2001. It is the line along which the machine sews, not single stitches.

## How to recognise it

The files are plain text, but nothing marks them as patterns. Most lines are pairs of numbers, and some begin with a short word, such as `aw`, `al`, `SL` or `segment`. This is from three files of 2002.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Pro-Q Designer](http://web.archive.org/web/20090422051121/http://pqdesigner.com:80/overview.htm) (Windows, gone) | reads and writes |
| [SideSaddle](http://web.archive.org/web/20160127082054/http://www.thequiltingsolution.com:80/files/Side_Saddle__Manual_3_0_0_97.pdf) (Windows, gone) | reads |
| [Embird](https://www.embird.net/machine-embroidery-formats/) | in its list of quilting formats |
| [PREMIER+ QuiltDesign Creator](https://softwarehelp.mysewnet.com/ECQ/help/win/10/Topics/File_Formats.htm) (Windows) | writes |
| [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/) | lists TXT to read and to write; its page doesn't name PC Quilter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PoinTrim manual](http://web.archive.org/web/20021109030849/http://www.pcquilter.com:80/programs/POINTRIM.PDF) (2002, PDF): by the maker, for a program that thins out the points. It explains the lines of a pattern
- [What the PC Quilter software can do](http://web.archive.org/web/20110820053527/http://www.pcquilter.com/software_feature.htm): with a list of the commands for patterns
- [Quiltworx: digital design formats](https://www.quiltworx.com/?p=7381): says that Handi Quilter's Pro-Stitcher takes these files too

Two searches found no layout and no open reader.

## Samples

- Patterns from the maker's old site, kept in the web archive as small text files: [aztec.txt](http://web.archive.org/web/20020406162748/http://pcquilter.com:80/patterns/aztec.txt), [stars.txt](http://web.archive.org/web/20020406165730/http://pcquilter.com:80/patterns/stars.txt) and [252_patt_leaf.txt](http://web.archive.org/web/20021014005656/http://www.pcquilter.com:80/Books/252_patt_leaf.txt). The old [page of patterns](http://web.archive.org/web/20020405184211/http://pcquilter.com:80/patterns.html) lists more. They have no licence.
- Urban Elementz has three free patterns, [Pansies](https://www.urbanelementz.com/pansies-free.html), [Heatwave](https://www.urbanelementz.com/heatwave-free.html) and [Plumeria](https://www.urbanelementz.com/plumeria-free.html). The page of each says that the download for quilting machines has TXT beside the files for other machines. The files themselves were not checked: the site refuses automated readers. The copyright is the designer's.

## Original software

PC Quilter's own programs, in the web archive from the maker's [software page](http://web.archive.org/web/20020204174626/http://www.pcquilter.com:80/software.html) of 2002:

- [quilt.exe](http://web.archive.org/web/20020204222746/http://www.pcquilter.com:80/programs/quilt.exe), version 33 of January 2002, runs the machine
- [make_pattern.exe](http://web.archive.org/web/20020204222325/http://www.pcquilter.com:80/programs/make_pattern.exe), version 26 of January 2002, makes patterns
- [PoinTrim](http://web.archive.org/web/20021109031609/http://www.pcquilter.com:80/programs/PoinTrim.exe), which takes out points

The later [QT Menu](http://web.archive.org/web/20110820053527/http://www.pcquilter.com/software_feature.htm) of 2004 for [Windows XP and Vista](http://web.archive.org/web/20110820021506/http://www.pcquilter.com/PC_requirements.htm) was not found.

None of them was run for this page.

## Related formats

- [Statler QLI](../s/statler-qli.md), [Innova AutoPilot path](../i/innova-autopilot-pat.md) and [XY quilting path](../x/xy-quilting-path.md): paths for other machines

## Technical specification

Only a part is described. In the [PoinTrim manual](http://web.archive.org/web/20021109030849/http://www.pcquilter.com:80/programs/POINTRIM.PDF), a line that starts with a digit, a sign or a decimal point holds a point, an X and a Y value, and both have to be there. All other lines are commands or comments, such as `aw` or `segment`. The unit and the meaning of the commands were not found.

## Open questions and notes

- Many picture programs know a `.txt` too: [plain ASCII art](../a/ascii-art.md), [ImageMagick's list of pixels](../i/imagemagick-txt-pixel-enumeration.md) and others.

## Sources

- Date: <http://web.archive.org/web/20020405184211/http://pcquilter.com:80/patterns.html> (copy of 5 April 2002, a list of patterns to download)
- [Embird: machine embroidery formats](https://www.embird.net/machine-embroidery-formats/)
- [PREMIER+ QuiltDesign Creator: file formats](https://softwarehelp.mysewnet.com/ECQ/help/win/10/Topics/File_Formats.htm)
- [Quiltworx: digital design formats](https://www.quiltworx.com/?p=7381)
- PC Quilter's old site: [history](http://web.archive.org/web/20090721041356/http://www.pcquilter.com:80/history.htm), [software in 2002](http://web.archive.org/web/20020204174626/http://www.pcquilter.com:80/software.html), [software in 2011](http://web.archive.org/web/20110820053527/http://www.pcquilter.com/software_feature.htm) and [patterns in 2010](http://web.archive.org/web/20100720005120/http://www.pcquilter.com:80/patterns.htm)
- [PoinTrim manual](http://web.archive.org/web/20021109030849/http://www.pcquilter.com:80/programs/POINTRIM.PDF)
- [SideSaddle manual 3.0.0.97](http://web.archive.org/web/20160127082054/http://www.thequiltingsolution.com:80/files/Side_Saddle__Manual_3_0_0_97.pdf) and [Pro-Q Designer: overview](http://web.archive.org/web/20090422051121/http://pqdesigner.com:80/overview.htm)
