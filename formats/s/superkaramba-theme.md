---
id: superkaramba-theme
name: "SuperKaramba theme"
also_known_as: ["Karamba theme", "SKZ"]
kinds: ["document, catalogue or container"]
extensions: ["theme", "skz"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Hans Karlsson", "Adam Geitgey", "KDE"]
first_released: "2003"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# SuperKaramba theme

A small picture on the desktop of KDE that shows the time, the load of the processor, the weather or anything else. A theme is a text file with one line for each part, and the pictures it names. It can carry a program script.

## How to recognise it

- The text file ends in `.theme`. Its first command is normally `KARAMBA` with a position and a size.
- An `.skz` file is a ZIP archive with the text file, the pictures and scripts. It begins with `PK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SuperKaramba](https://github.com/KDE/superkaramba) (C++) | shows the theme and runs its script |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [karamba.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/karamba.cpp) reads the commands.
- [themefile.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/themefile.cpp) opens folders and `.skz` archives.
- [lineparser.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/lineparser.cpp) takes a line apart.
- [bar.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/meters/bar.cpp) and [graph.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/meters/graph.cpp) draw two of the parts.
- [The FAQ](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/doc/faq/faq.txt) of the program.
- [Create themes](https://netdragon.sourceforge.net/screate.html), the makers' own guide to the theme file

## Samples

The source code holds small examples, for instance [bar.theme](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/examples/bar/bar.theme), [image.theme](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/examples/image/image.theme) and [graph.theme](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/examples/graph/graph.theme).
- [All 24 folders of examples](https://github.com/KDE/superkaramba/tree/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/examples)

## Original software

- [SuperKaramba](https://github.com/KDE/superkaramba), free software, later a part of KDE
- [Older versions](https://netdragon.sourceforge.net/sdownload.html) of the makers, 0.36 to 0.39 of 20 March 2006, as source code
- [Karamba 0.17](https://sourceforge.net/projects/karamba/files/), the older program that SuperKaramba grew from, as source code

## Related formats

- [Rainmeter skin package](../r/rainmeter-skin.md) is the same idea for Windows.
- [PNG](../p/png.md) is the usual kind of picture.

## Technical specification

**Lines**

- The first word is the command. Capital and small letters are the same.
- After it come pairs `NAME=value`. A `\` at the end joins the next line.
- Colours are `red,green,blue`, with an optional fourth number for opacity.

**Commands**

| Command | Meaning |
|---|---|
| `KARAMBA` | position `X`, `Y` and size `W`, `H` of the whole. 300 × 300 without a size. `INTERVAL` is the time between two looks at the values, in milliseconds |
| `THEME` | `PATH` names another theme to load |
| `<GROUP>` … `</GROUP>` | moves everything between them by `X` and `Y` |
| `IMAGE` | a picture. `PATHROLL` is another one for when the pointer is above it |
| `BAR` | a picture, shown only as far as the value goes between `MIN` and `MAX`. Upright bars grow from below |
| `GRAPH` | a curve of the last `POINTS` values |
| `TEXT`, `RICHTEXT`, `CLICKMAP`, `INPUT` | text, also clickable or to be typed in |
| `DEFAULTFONT` | font, size, colour and shadow for the texts after it |
| `CLICKAREA` | a rectangle that starts a program |

`MIN` is 0 and `MAX` 100 if they are not given. `SENSOR=` names where a value comes from, for example `CPU`, `MEMORY`, `DISK`, `NETWORK`, `UPTIME`, `TIME`, `TEXTFILE` or `PROGRAM`.

**The `.skz` archive**

The file `maindata.xml` is optional. It can hold the name, the author, the version, the licence, an icon, the name of the `.theme` file and that of the script. Without it, the program looks for a `.theme` file and a script with the name of the archive.

## Open questions and notes

- **A theme can run programs**: by its script, by `PROGRAM` and by clicks. Look into one before you load it.
- `MASK`, a picture that gave the theme its outline, is still named in the code but no longer has an effect.
- Karamba by Hans Karlsson came first, in spring 2003. SuperKaramba by Adam Geitgey was made from it soon after. The themes of the two were not compared.

## Sources

- Date: [Eye on Karamba: Talking to Hans Karlsson](https://dot.kde.org/2003/05/05/eye-karamba-talking-hans-karlsson/), of 5 May 2003, which says that Karamba came out about a month before
- [The makers' old site](https://netdragon.sourceforge.net/ssuperkaramba.html)
- [Create themes](https://netdragon.sourceforge.net/screate.html)
- [SuperKaramba: karamba.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/karamba.cpp)
- [SuperKaramba: themefile.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/themefile.cpp)
- [SuperKaramba: lineparser.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/lineparser.cpp)
- [SuperKaramba: bar.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/meters/bar.cpp)
- [SuperKaramba: graph.cpp](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/src/meters/graph.cpp)
- [SuperKaramba: FAQ](https://github.com/KDE/superkaramba/blob/6122c317bcee7d965dd916adf8d4eb1cfa6a5194/doc/faq/faq.txt)
