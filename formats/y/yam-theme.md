---
id: yam-theme
name: "YAM theme"
also_known_as: []
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["theme"]
mime_types: []
platforms: ["Amiga", "MorphOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software; open tool"
status: researched
needs: ["date"]
---

# YAM theme

A folder that gives YAM, a mail program for the Amiga, its pictures: buttons, folder signs, message signs and the pictures of the settings window. A small text file named `.theme` stands with them. Before themes came with YAM 2.5, the pictures lay in the program's folder `Icons`, with a whole row of buttons in one picture.

## How to recognise it

The folder holds a file named `.theme`, and its first three letters are `YTH`, in either case.

## Versions and variants

| Number after `YTH` | Program |
|---|---|
| 1 | YAM 2.5 |
| 2 | YAM 2.8 |

Before themes there were files named `Main.toolbar`, `Read.toolbar`, `Write.toolbar` and `Address.toolbar`. The same names with `_S` and `_G` held the pressed and the greyed-out buttons.

## What opens it

| Program | What it does |
|---|---|
| YAM | Uses the theme. It checks the number and takes only themes of its own version |

Any viewer for the picture files opens the pictures one by one.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Themes.c](https://github.com/jens-maus/yam/blob/28d6cc60f3e6224fa3a1d78ba96ca6a06230a874/src/Themes.c) in the source of YAM

## Samples

- [The default theme](https://github.com/jens-maus/yam/blob/28d6cc60f3e6224fa3a1d78ba96ca6a06230a874/dist/common/YAM/Resources/Themes/default/.theme) in the source of YAM
- [Older button pictures](https://aminet.net/package/comm/yam/YAMIGfx) by John Perry on Aminet, 1998

## Original software

[YAM](https://github.com/jens-maus/yam) is free and its source is open.

## Related formats

- [ILBM](../i/ilbm.md): an ordinary picture format of the Amiga.
- [Amiga Workbench icon](../a/amiga-workbench-icon.md)

## Technical specification

The first line of `.theme` is `YTH`, a number and any other text, for example `YTH2 - YAM Theme`. Each further line has a name, `=` and a value. Whatever follows `;` or `#` is a remark.

| Name | Meaning |
|---|---|
| `Name`, `Author`, `URL`, `Version` | About the theme |
| `IgnoreMissingImages` | Yes or no: no warning when a picture is missing |
| Name of a picture | Another file to use for this picture. Without a `:` the path starts at the theme's folder |

The pictures have fixed names without an ending and lie in five folders:

| Folder | Pictures |
|---|---|
| `config` | Pages of the settings, such as `config_abook`; each also with `_big` |
| `folder` | Signs for mail folders, such as `folder_incoming` and `folder_incoming_new` |
| `icon` | `check`, `empty`, `new` and `old`, for the program's own icon. A name can end in `_os3`, `_os4`, `_mos` or `_aros` for one kind of system |
| `status` | Signs for messages, such as `status_attach` and `status_unread` |
| `toolbar` | Buttons, such as `tb_reply`; with `_s` pressed and with `_g` greyed out |

YAM loads the pictures through the picture datatype of the system, so any format with a datatype will do.

## Open questions and notes

- XnView lists "NI4YAM" with the ending `.toolbar`. That fits the older button files. No text about that name was found.

## Sources

- Date: no source
- [ImageCache.c](https://github.com/jens-maus/yam/blob/28d6cc60f3e6224fa3a1d78ba96ca6a06230a874/src/ImageCache.c)
- [File list and readme of older pictures](https://aminet.net/package/comm/yam/YAMIGfx)
- [Readme of a set of buttons by Andrea Gaviraghi](https://github.com/jens-maus/yam/blob/28d6cc60f3e6224fa3a1d78ba96ca6a06230a874/contrib/Gfx/Andrea_Gaviraghi/Toolbar4YAM.readme)
- [Themes.c](https://github.com/jens-maus/yam/blob/28d6cc60f3e6224fa3a1d78ba96ca6a06230a874/src/Themes.c)
