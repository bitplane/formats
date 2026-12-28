---
id: aston-theme
name: "Aston theme"
also_known_as: ["ATZ", "compiled Aston theme"]
kinds: ["document, catalogue or container"]
extensions: ["atz"]
mime_types: []
platforms: ["Windows"]
developers: ["Gladiators Software"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the makers' tutorial, which describes these files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification"]
---

# Aston theme

A theme for Aston 1, a program that replaces the desktop of Windows. It holds pictures for the taskbar, the menu, the buttons and the desktop, with the settings that belong to them.

## How to recognise it

The ending is `.atz`. The makers' tutorial says that any common packing program can open the archive, without naming its kind.

## Versions and variants

Files of this kind exist from Aston 1.9.2 on. Earlier versions can't read them. Aston 2 has [themes of another kind](../a/aston-2-theme.md).

## What opens it

| Program | What it does |
|---|---|
| Aston 1.9.2 and later | puts the theme on the desktop. Its Theme Wizard makes these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The makers' [tutorial for Aston 1](http://www.astonshell.com/aston/tutorial/) tells how to make the pictures and pack a theme. It doesn't list the files in the archive or the settings.

## Samples

None recorded yet.

## Original software

Aston, a paid program for Windows. The [site of the makers](http://www.astonshell.com/) is still there. Older copies are at the Internet Archive:

- [Aston 1.2.3](https://archive.org/details/aston123_zip) (2000)
- [Aston XP 1.81](https://archive.org/details/aston-xp-1.81) (2003)
- [Aston, October 2004](https://archive.org/details/tucows_194336_Aston), without a version number

None of them was opened for this page. The first two are too old for `.atz` files.

## Related formats

- [Aston ANK animated object](../a/aston-ank.md) is the animation of a button or a desktop object in such a theme.
- [Aston 3PIC](../a/aston-3pic.md) is a stretching picture in such a theme.
- [AltDesk skin](../a/altdesk-skin.md) can be part of a theme.
- [CursorXP theme](../c/cursorxp-theme.md): the tutorial names it as a choice for the cursors.

## Technical specification

No full description of the archive was found. From the tutorial:

**What a theme can hold**

- the name, the designer, a contact, the screen size and a short description
- a preview picture of 300 × 225 pixels
- the background of the desktop
- pictures for the taskbar, the area beside the clock, the start button, the main menu and the toolbars
- pictures and settings of the plug-ins
- optional: the colours of Windows, cursors, fonts and a skin for AltDesk

A theme can be for one screen size or for all. Themes for several screen sizes can be joined in one file.

**Pictures**

| Kind | Use |
|---|---|
| BMP | anything without half-transparent parts. 24 bits per pixel are advised |
| PNG with 32 bits | parts with half-transparent pixels |
| JPEG | the background of the desktop |
| ICO | icons. PNG is advised instead |
| ANI | small animations of up to 255 × 255 pixels |
| ANK, ANKz | [animations with four states](../a/aston-ank.md) |
| 3PIC | [a picture in three parts](../a/aston-3pic.md) |

In a BMP the colour 255, 0, 255 is transparent. The value has to be exact: 254, 1, 254 stays pink.

Not every part can be transparent:

| Part | Transparent colour | Half-transparent PNG |
|---|---|---|
| desktop icons, ANK objects, plug-ins | yes | yes |
| buttons of the taskbar, start button | yes | yes |
| taskbar, area beside the clock, main menu | no | no |
| toolbar, first level | no | no |
| toolbar, second and third level | yes | no |

The three pictures of the start button (normal, under the mouse, pressed) have the same size. The icon of Aston beside the clock is a BMP or ICO of 16 × 16 pixels with 8 or 24 bits per pixel.

## Open questions and notes

- How the archive is packed and where the settings are stored is open.
- The older themes, made before version 1.9.2, were not described in what was read.
- Still to find: names of the files in the archive

## Sources

- [Aston tutorial, contents](http://www.astonshell.com/aston/tutorial/)
- [Resource types](http://www.astonshell.com/aston/tutorial/resources.html)
- [Transparency](http://www.astonshell.com/aston/tutorial/transparency.html)
- [Taskbar](http://www.astonshell.com/aston/tutorial/tasktray.html)
- [Main menu and start button](http://www.astonshell.com/aston/tutorial/mmstart.html)
- [Finishing your theme](http://www.astonshell.com/aston/tutorial/finishing.html)
