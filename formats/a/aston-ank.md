---
id: aston-ank
name: "Aston ANK animated object"
also_known_as: ["ANK", "ANKz"]
kinds: ["animation"]
extensions: ["ank", "ankz"]
mime_types: []
platforms: ["Windows"]
developers: ["Gladiators Software"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the makers' tutorial"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# Aston ANK animated object

A small text file that makes a moving button or desktop object out of strips of pictures. It is used in themes for Aston, a program that replaces the desktop of Windows.

## How to recognise it

A text file with the ending `.ank` and the sections `[Normal]`, `[MouseOver]`, `[MouseLeave]` and `[Click]`. With the ending `.ankz` it is a ZIP archive.

## Versions and variants

- `.ank`: the text file. The pictures lie beside it. The tutorial says that Aston 1.8.0 and later can make animations of this kind.
- `.ankz`: a ZIP archive with the text file and all its pictures, from Aston 1.9.2 on. There must be no folders in it.

## What opens it

| Program | What it does |
|---|---|
| Aston | shows the objects on the desktop and as start button, and can edit them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The makers' [tutorial](http://www.astonshell.com/aston/tutorial/resources.html) explains the file with two full examples. No second description was searched for beyond a web search.

## Samples

None recorded yet.

## Original software

- [Aston XP 1.81](https://archive.org/details/aston-xp-1.81) (2003) for Windows
- [Aston, October 2004](https://archive.org/details/tucows_194336_Aston), without a version number
- [Aston](http://www.astonshell.com/), the site of the makers

Neither program was opened for this page.

## Related formats

- [Aston theme](../a/aston-theme.md) holds such objects.
- [ANI](../w/windows-animated-cursor.md) files can be used as strips. The times in them are then ignored.

## Technical specification

Each section stands for one state: at rest, the mouse comes over the object, the mouse leaves it, and a click. The keys are the same in each:

| Key | Meaning |
|---|---|
| `File` | the strip of pictures: BMP, PNG or ANI |
| `Count` | number of pictures in the strip |
| `Frames` | order in which they are shown |
| `Interval` | time between two pictures, in milliseconds |
| `Loop` | the picture from which the animation repeats. In the tutorial's example it plays 0 to 47 once, and then 41 to 47 again and again |

All pictures of a strip have the same size. States can share a strip or have their own.

**Order of the pictures**

Pictures are counted from 0. `,` separates single ones, and `-` stands for a run: `0-3` is the same as `0,1,2,3`. A run can go backwards, as in `5-0`, and be joined to another, as in `5-0-5`. A picture that is named several times makes a pause.

**Transparent parts**

In a BMP the colour 255, 0, 255 is transparent. A PNG can have half-transparent pixels.

## Open questions and notes

- Whether the strip runs from left to right or from top to bottom is not said in the text. A sample strip on the page is 150 pixels wide and 26 high.
- The tutorial explains `5-0-5` as "from 0 to 5 and then in the reversed order", but the run itself starts at 5.

## Sources

- [Resource types, Aston tutorial](http://www.astonshell.com/aston/tutorial/resources.html)
- [Transparency, Aston tutorial](http://www.astonshell.com/aston/tutorial/transparency.html)
