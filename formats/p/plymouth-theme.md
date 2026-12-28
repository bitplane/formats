---
id: plymouth-theme
name: "Plymouth theme"
also_known_as: ["Plymouth boot splash"]
kinds: ["document, catalogue or container", "animation"]
extensions: ["plymouth"]
mime_types: []
platforms: ["Linux"]
developers: ["Kristian Høgsberg", "Ray Strode", "Peter Jones"]
first_released: "2009"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Plymouth theme

The moving picture that a Linux system shows while it starts. Plymouth draws it. A theme is a folder with a text file ending in `.plymouth`, which chooses one of several drawing modules, and the PNG pictures that this module expects. One of the modules runs a script that comes with the theme.

## How to recognise it

A text file `<name>.plymouth` that begins with `[Plymouth Theme]` and has the line `ModuleName=`. It lies in a folder of the same name with PNG pictures, often a long row of numbered ones.

## Versions and variants

The first versions of Plymouth, from May 2008 on, had their pictures in drawing modules. Version 0.7.0 of August 2009 divided these into modules and themes.

## What opens it

| Program | What it does |
|---|---|
| [Plymouth](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/main.c) (C) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scripts](https://www.freedesktop.org/wiki/Software/Plymouth/Scripts/), the makers' description of the script language
- [The theme glow](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/themes/glow/glow.plymouth.in) and [the theme fade-in](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/themes/fade-in/fade-in.plymouth.in), examples
- [Reader of the module two-step](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/plugins/splash/two-step/plugin.c)

## Samples

- [Eleven themes](https://github.com/Jolicloud/plymouth/tree/2c591d6da99b47b5293db2ca270649cf01908dc9/themes) in an older copy of the source code, among them `glow`, `solar`, `spinfinity` and `script`

## Original software

[Plymouth](https://www.freedesktop.org/wiki/Software/Plymouth/), a free program that runs before the desktop. Its [packed source code](http://www.freedesktop.org/software/plymouth/releases/) lies beside it.

## Related formats

- [PNG](../p/png.md), the form of all pictures
- [gfxboot font](../g/gfxboot-font.md) and [GRUB theme](../g/grub-theme.md), for the menu before the system starts
- [Stardock BootSkin](../s/stardock-bootskin.md), for the start of Windows

## Technical specification

### The text file

It has parts in square brackets and lines `key=value`.

| Part | Key | Meaning |
|---|---|---|
| `[Plymouth Theme]` | `Name`, `Description` | for people |
| | `ModuleName` | which module draws |
| `[<name of the module>]` | `ImageDir` | full path of the folder with the pictures |
| | others | settings of that module |

### Modules

| Module | Pictures | Settings |
|---|---|---|
| `two-step` | `lock.png`, `box.png`, `corner-image.png`, `progress-*`, `throbber-*` | below |
| `throbgress` | `lock.png`, `box.png`, `throbber-*` | |
| `fade-throbber` | `star.png`, `lock.png` | |
| `space-flares` | `lock.png`, `box.png`, `star.png`, `progress_bar.png` and planets | |
| `script` | any | `ScriptFile`, full path of the script |
| `text`, `details` | none | |

The first four also use `bullet.png` and `entry.png` for typing in a password.

`two-step` first shows the pictures `progress-*` as the start goes on. At the end it plays `throbber-*` once. When the computer is switched off only `throbber-*` is shown. Its settings are:

| Key | Meaning | If missing |
|---|---|---|
| `HorizontalAlignment`, `VerticalAlignment` | place, from 0 to 1 | .5 |
| `Transition` | change from one picture to the next: `fade-over`, `cross-fade` or `merge-fade` | none |
| `TransitionDuration` | its length | 0 |
| `BackgroundStartColor`, `BackgroundEndColor` | background, a number such as 0x202020 | set when the program is built |

### Rows of pictures

The program takes all files in the folder whose names begin with `progress-` or `throbber-` and end in `.png`. It sorts them the way version numbers are sorted, so that `throbber-9.png` comes before `throbber-10.png`. There is no list of the pictures and no time for each one.

### Script

The script language looks like C. It has objects for pictures, for sprites that show a picture at a place on the screen, and for the window. `Image("name.png")` loads a file from `ImageDir`. Other functions scale and rotate a picture or make one from a text. The theme can give functions that Plymouth calls: for each new picture on the screen, for progress, for a password and for messages.

## Open questions and notes

- The source read here is an older copy on GitHub, whose files name years up to 2009. The project's own server doesn't let programs read it, so later modules and settings are not described.
- Still to find: modules added after the version read here

## Sources

- Date: [Plymouth: news of version 0.7.0](http://www.freedesktop.org/software/plymouth/releases/plymouth-0.7.0.tar.bz2.NEWS), and [the folder of releases](http://www.freedesktop.org/software/plymouth/releases/), where that version is of 11 August 2009
- [Plymouth: AUTHORS](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/AUTHORS)
- [Plymouth: ply-throbber.c](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/libply-splash-graphics/ply-throbber.c) and [ply-progress-animation.c](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/libply-splash-graphics/ply-progress-animation.c)
- [Modules script](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/plugins/splash/script/plugin.c), [throbgress](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/plugins/splash/throbgress/plugin.c), [fade-throbber](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/plugins/splash/fade-throbber/plugin.c) and [space-flares](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/plugins/splash/space-flares/plugin.c)
- [Scripts](https://www.freedesktop.org/wiki/Software/Plymouth/Scripts/)
- [The theme glow](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/themes/glow/glow.plymouth.in)
- [the theme fade-in](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/themes/fade-in/fade-in.plymouth.in)
- [Reader of the module two-step](https://github.com/Jolicloud/plymouth/blob/2c591d6da99b47b5293db2ca270649cf01908dc9/src/plugins/splash/two-step/plugin.c)
