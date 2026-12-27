---
id: simcity-4-atc
name: "ATC and AVP animations (SimCity 4)"
also_known_as: ["Animated Texture Collection", "Animation View Position"]
kinds: ["texture", "animation"]
extensions: ["atc", "avp"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Maxis"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# ATC and AVP animations (SimCity 4)

Small moving pictures in the city game SimCity 4, such as traffic lights. The pictures themselves are side by side in an [FSH](../f/fsh-ea-sports.md) image. An ATC file, for Animated Texture Collection, names this image and up to five AVP files, one for each zoom level. An AVP file, for Animation View Position, tells where in the image the frames are. All of them lie in the game's DBPF archives.

## How to recognise it

| File | First bytes | Length |
|---|---|---|
| ATC | `EC D1 A5 29` | 48 |
| AVP | `75 CD AD 09` | 68 to 100 |

The numbers are the ones by which the game's archives tell the kinds of files apart.

## Versions and variants

None recorded.

## What opens it

The game itself reads them. Nothing else was found that shows them as pictures. The encyclopedia page speaks of the Reader, a tool for the game's archives, in which such animations can appear.

## Documentation

- [ATC](https://web.archive.org/web/20120620153053/http://www.wiki.sc4devotion.com/index.php?title=ATC), SimCity 4 Encyclopaedia (archived copy)
- [AVP](https://web.archive.org/web/20120617141352/http://www.wiki.sc4devotion.com/index.php?title=AVP), SimCity 4 Encyclopaedia (archived copy)
- [TrID's list](https://mark0.net/soft-trid-deflist.html)

## Samples

The files are inside the game's DBPF archives. [scdbpf](https://github.com/memo33/scdbpf) (Scala, open source) reads such archives, but says nothing of ATC and AVP.

## Original software

- [SimCity 4](https://archive.org/details/simcity4_202306), Maxis and Electronic Arts, 2003, for Windows
- [SimCity 4 for the Macintosh](https://archive.org/details/SimCity_4_Macintosh_USA), disc images
- [SimCity 4 Deluxe Edition](https://archive.org/details/simcity-4-deluxe-edition-2008-ea-disc-1-cd-alt), an edition of 2008, first disc

None of them was opened for this page.

## Related formats

- [FSH (EA Sports)](../f/fsh-ea-sports.md): the image with the frames

## Technical specification

From the SimCity 4 Encyclopaedia. Numbers are little-endian, with 32 bits if nothing else is said. Files are named by three numbers: type, group and instance.

**ATC**

| Offset | Contents |
|---|---|
| 0 | 29A5D1EC (hex), the type of ATC files |
| 4, 8, 12 | type, group and instance of the FSH image. The type is 7AB50E44 (hex), the group mostly 2A2458F9 |
| 16 | 09ADCD75 (hex), the type of the AVP files |
| 20 | 2A2458F9 (hex), their group |
| 24, 28, 32, 36, 40 | instance of the AVP file for zoom level 1 to 5. The first two are mostly 0, as animations are not seen at these levels |
| 44 | number of frames |

**AVP**

| Offset | Contents |
|---|---|
| 0 | 09ADCD75 (hex) |
| 4 | number of rotations |
| 8 | main version, 1 |
| 12 | second version, 1 |
| 16 | 16 bytes of zero |
| 32 | number of rotations again |
| 36 | 8 bytes for each rotation |

Four rotations are used for things, and eight for sprites such as people. Each has these bytes:

| Offset | Contents |
|---|---|
| 0 | number of the image in the FSH file |
| 1 | 8, for FSH |
| 2, 3 | x and y of the first frame in the image |
| 4, 5 | width and height of a frame |
| 6, 7 | x and y of the anchor point |

Each ATC file needs AVP files of its own. Otherwise the game shows a brown box.

## Open questions and notes

How the later frames follow the first one in the image is not said.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/SimCity_4)
- [ATC](https://web.archive.org/web/20120620153053/http://www.wiki.sc4devotion.com/index.php?title=ATC)
- [AVP](https://web.archive.org/web/20120617141352/http://www.wiki.sc4devotion.com/index.php?title=AVP)
- [TrID's list](https://mark0.net/soft-trid-deflist.html)
