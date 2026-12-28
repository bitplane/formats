---
id: techland-3da
name: "Techland 3D model (3DA)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3da"]
mime_types: []
platforms: ["Windows"]
developers: ["Techland"]
first_released: "<=2001"
date_basis: "sourced limit: the oldest `.3DA` files in a [copy of Pet Racer](https://archive.org/details/pet-racer-2001) are dated September 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "documentation"]
---

# Techland 3D model (3DA)

Models in games on the Chrome Engine of the Polish studio Techland. Two of the games are by another studio, Avalon Style Entertainment.

## How to recognise it

Starts with `3DA_`. Two bytes that differ from game to game follow, then two zero bytes ([TrID list](https://mark0.net/soft-trid-deflist--.html)).

## Versions and variants

| Bytes 4 and 5 | Game | Files behind the definition |
|---|---|---|
| `01 01` | Pet Racer | 261 |
| `04 02` | Chrome | 2 |
| `07 02` | Xpand Rally | 52 |
| `08 02` | 4x4 Hummer | 2 |
| `09 02` | UAZ 4X4 Racing | 2 |
| `0A 02` | Xpand Rally Xtreme | 1770 |

A tool by a player calls it the version ([ChromeGame](http://fallout.bplaced.net/chromegame/)).

## What opens it

| Program | What it does |
|---|---|
| [Chrome Exporter 1.0](https://maxplugins.de/max3.php?page=3&range=Import+%2F+Export&sort=Date) (2003) and [Xpand Rally Exporter 1.0](https://www.maxplugins.de/max7.php?page=15&range=Import+%2F+Export&sort=Author) (2004), Techland's plug-ins for 3ds Max | write models for the games Chrome and Xpand Rally |
| ChromEd (Windows, closed) | Techland's level editor; its disc holds `.3da` files |
| [3DA Version ID switcher](http://fallout.bplaced.net/chromegame/) (2012) | changes the version number in a file |

## Documentation

- A tutorial on the plug-in and ChromEd is named on the [download page of the fan site ChromeGame](http://fallout.bplaced.net/chromegame/downloads.html), but the file is gone

## Samples

- 52 files on the disc of [Xpand Rally, ASUS edition](https://archive.org/details/xpand-rally-asus-oem-edition), for example in `ProgramFilesFolder/Data/Interface`, 1,267 bytes and up
- 483 files in the folder of [Pet Racer](https://archive.org/details/pet-racer-2001)

## Original software

The plug-ins and the editor:

- [Plug-in for 3ds Max](http://fallout.bplaced.net/chromegame/files/misc/3dmax.zip) (297 KB), on the fan site ChromeGame
- [Xpand Rally, ASUS edition](https://archive.org/details/xpand-rally-asus-oem-edition) (2004): the whole game, with the editor in `ChromEd.cab`
- [3DA Version ID switcher 0.1.2.13](http://fallout.bplaced.net/chromegame/files/misc/3da_ver_id_v0.1.2.13.rar), by a player

The other games:

- [Pet Racer](https://archive.org/details/PetRacer), demo, and the [Hungarian disc](https://archive.org/details/pet-racer-hun) (2001)
- [Chrome](https://archive.org/details/chrome-2003) (2003), images of the discs
- [Xpand Rally Xtreme](https://archive.org/details/xpand-rally-xtreme), Polish disc
- [4x4 Hummer](https://archive.org/details/4x4_Hummer_-_Gelaendewagen_Simulator-DE-trgf), German edition of 2009
- [UAZ Racing 4x4](https://archive.org/details/UAZ_Racing_4X4_2007_PTBR), Brazilian edition of 2007

## Related formats

None known.

## Technical specification

Not described. The files of both Xpand Rally games hold the text `.mat`, and those of Pet Racer `.png`: names of materials and pictures, it seems.

## Open questions and notes

None recorded yet.

## Sources

- [Pet Racer (2001)](https://archive.org/details/pet-racer-2001): list of files
- [ChromeGame: downloads](http://fallout.bplaced.net/chromegame/downloads.html)
- [Xpand Rally, ASUS edition](https://archive.org/details/xpand-rally-asus-oem-edition): description and list of files
