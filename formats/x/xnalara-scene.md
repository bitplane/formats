---
id: xnalara-scene
name: "XNALara scene"
also_known_as: ["XPS scene", ".scene"]
kinds: ["3D model or scene"]
extensions: ["scene"]
mime_types: []
platforms: ["Windows"]
developers: ["XNAaraL"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# XNALara scene

A saved scene of XNALara and its follower XPS, two programs for posing game figures. It lists the figures with their poses and places, and adds the camera, three lights, colours and background. The figures themselves are not in the file, only the folders they came from.

## How to recognise it

There is no mark. The first four bytes are the version as two 16-bit numbers, low byte first: `01 00 0B 00` is version 1.11. The number of figures follows, and then a text such as the kind of the first figure.

## Versions and variants

The program reads its own older files, and the source shows what each version brought:

| Version | What is new |
|---|---|
| 1.1 | background colour |
| 1.2 | strength of the light |
| 1.3 | bones can be moved, not only turned |
| 1.4 | second light |
| 1.5 | folder of each figure |
| 1.6 | dome of the sky |
| 1.7 | size of the window |
| 1.8 | scale for each axis |
| 1.9 | brightness, gamma, contrast and saturation |
| 1.10 | third light |
| 1.11 | two glow colours for each figure |

XPS went on with higher numbers. From 1.21 at the latest the bones are stored with their names and a scale. That is known only from the add-on for Blender.

## What opens it

| Program | What it does |
|---|---|
| [XNALara](https://svn.code.sf.net/p/xnalara/code/!svn/bc/12/XNALara/SceneImportExport.cs) (C#) | the program itself; reads and writes up to 1.11 |
| [XPS/XNALara Scene Importer](https://github.com/Darkblader24/XPS-XNALara-Scene-Importer/blob/68ae6a47d7d5f4e1a9c9667ef316ffbf4e17147a/README.md) (Python, for Blender) | reads 1.21 and later |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SceneImportExport.cs](https://svn.code.sf.net/p/xnalara/code/!svn/bc/12/XNALara/SceneImportExport.cs): reader and writer of XNALara
- [import_handler.py](https://github.com/Darkblader24/XPS-XNALara-Scene-Importer/blob/68ae6a47d7d5f4e1a9c9667ef316ffbf4e17147a/import_handler.py): reader of the add-on

## Samples

None recorded yet.

## Original software

XNALara, whose source is at [SourceForge](https://sourceforge.net/projects/xnalara/), and XPS.

## Related formats

- [XNALara model](../x/xnalara-mesh.md): the figures.
- [XNALara pose](../x/xnalara-pose.md): a pose alone, as text.

## Technical specification

Numbers are stored low byte first; numbers with a fraction are 32-bit floats. A text has its length in front, in seven-bit pieces as .NET writes it: up to 127 in one byte, longer ones in two. A yes or no is one byte. A colour is red, green and blue, one byte each.

This is version 1.11, in the order of the file:

| Part | Contents |
|---|---|
| Version | 1 and 11, 16 bits each |
| Figures | number, 32 bits; then each figure |
| Camera | angle of view, target (3), distance, turn to the side, turn up |
| Three lights | for each: direction (3), strength, colour, depth of shadow |
| Look | brightness, gamma, contrast, saturation |
| Ground | shown or not, name of its picture |
| Background | colour, name of a picture |
| Sky | shown or not, kind (text), turn, height |
| Window | filling the screen or not, width and height, 32 bits each |

**Figure**

| Part | Contents |
|---|---|
| kind | text |
| folder | text |
| shown | yes or no |
| scale | 3 numbers |
| bones | for each bone: turn (3), shift (3) |
| place | 3 numbers |
| extras | number, 32 bits; for each a name and whether it is shown |
| glow | two colours of 3 floats each, left and right |

The number of bones is not in the file, nor are their names. The program takes them from the figure, so a scene can't be read without the figures.

**From 1.21 on**, as the add-on reads it: after the scale comes a 32-bit number of bones, and each bone has a name, turn, shift and scale. After the extras comes a second list of them with a 16-bit number. Four unknown bytes stand before the first light, and one byte after the look. In versions after 1.21 there is also a byte before the look and four more bytes after it, and after the background picture two texts: how it is fitted and the name of a picture in front. From 1.30 a byte stands before the second and the third light.

## Open questions and notes

- The program writes `data\ground.png` as the picture of the ground in every file, and no name for the background picture. It ignores both when it reads.
- The add-on turns the angles only after rounding; it was not looked into in what unit XPS keeps the camera.
- Still to find: the versions after 1.11 from the program itself

## Sources

- Date: no source
- [SceneImportExport.cs](https://svn.code.sf.net/p/xnalara/code/!svn/bc/12/XNALara/SceneImportExport.cs)
- [import_handler.py](https://github.com/Darkblader24/XPS-XNALara-Scene-Importer/blob/68ae6a47d7d5f4e1a9c9667ef316ffbf4e17147a/import_handler.py)
- [bin_ops.py](https://github.com/Darkblader24/XPS-XNALara-Scene-Importer/blob/68ae6a47d7d5f4e1a9c9667ef316ffbf4e17147a/bin_ops.py)
- [README of the add-on](https://github.com/Darkblader24/XPS-XNALara-Scene-Importer/blob/68ae6a47d7d5f4e1a9c9667ef316ffbf4e17147a/README.md)
