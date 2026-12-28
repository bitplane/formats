---
id: deluxe-video
name: "Deluxe Video (IFF VDEO)"
also_known_as: ["VDEO"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["Electronic Arts"]
first_released: "1986"
date_basis: "sourced limit: the year of the program"
registry_ids:
  just_solve: "VDEO"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["deluxeVideo"]
opened_by: "original software"
status: researched
needs: ["specification", "software that opens it"]
---

# Deluxe Video (IFF VDEO)

The plan of a film from Deluxe Video Construction Set for the Amiga. The program moves pictures, small figures and texts, and plays music with them. It is built like other IFF files.

## How to recognise it

`FORM` at the start and `VDEO` at offset 8

TrID's list also gives what comes after it: `VDEO` or `FORM` in files of the first versions, and a `FORM` with `pVID` in files of Deluxe Video III.

## Versions and variants

| Version of the program | Year | Next letters, according to TrID |
|---|---|---|
| 1.0 | 1986 | `VDEO` or `FORM` |
| Deluxe Video III 1.06 | 1989 | a `FORM` with `pVID` |

Version III can also use pictures in HAM, high resolution and interlace. It needs Workbench 1.3.

## What opens it

| Program | What it does |
|---|---|
| Deluxe Video (Amiga) | makes and plays the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Obligement: Deluxe Video Construction Set](http://obligement.free.fr/articles/deluxevideoconstructionset.php) (French): how the program works

## Samples

- [One file in dexvert's sample collection](https://sembiance.com/fileFormatSamples/video/deluxeVideo/), `Slide.Animy.4`, 12,250 bytes
- [Deluxe Video III](https://archive.org/details/deluxe-video-iii): sample videos on the disks `DVExamples1` and `DVExamples2`
- [WORMS1st](https://aminet.net/package/pix/anim/WORMS1st) on Aminet, a "DVideo animation from Poland" of 1996

## Original software

- [Deluxe Video III](https://archive.org/details/deluxe-video-iii) (1989) for the Amiga: the manual and five disks
- Deluxe Video 1.0 (1986), [disk 1](https://archive.org/download/CommodoreAmigaApplicationsADF/Deluxe%20Video%20v1.0%20%281986%29%28Electronic%20Arts%29%28Disk%201%20of%203%29%5Bv%20Byte%20Bandit%5D.zip), [disk 2](https://archive.org/download/CommodoreAmigaApplicationsADF/Deluxe%20Video%20v1.0%20%281986%29%28Electronic%20Arts%29%28Disk%202%20of%203%29.zip) and [disk 3](https://archive.org/download/CommodoreAmigaApplicationsADF/Deluxe%20Video%20v1.0%20%281986%29%28Electronic%20Arts%29%28Disk%203%20of%203%29%5Bv%20Byte%20Bandit%5D.zip). The names of disks 1 and 3 warn of a virus, Byte Bandit
- Deluxe Video III 1.06 (1989), [maker](https://archive.org/download/CommodoreAmigaApplicationsADF/Deluxe%20Video%20III%20v1.06%20%281989%29%28Electronic%20Arts%29%28Disk%201%20of%204%29%28Maker%29.zip), [player](https://archive.org/download/CommodoreAmigaApplicationsADF/Deluxe%20Video%20III%20v1.06%20%281989%29%28Electronic%20Arts%29%28Disk%202%20of%204%29%28Player%29.zip), [examples 1](https://archive.org/download/CommodoreAmigaApplicationsADF/Deluxe%20Video%20III%20v1.06%20%281989%29%28Electronic%20Arts%29%28Disk%203%20of%204%29%28Examples%20Disk%201%20of%202%29.zip) and [examples 2](https://archive.org/download/CommodoreAmigaApplicationsADF/Deluxe%20Video%20III%20v1.06%20%281989%29%28Electronic%20Arts%29%28Disk%204%20of%204%29%28Examples%20Disk%202%20of%202%29.zip). These disks are from [a collection of Amiga applications](https://archive.org/details/CommodoreAmigaApplicationsADF)

None of them was opened for this page. The player of Deluxe Video III, `DVPlayer`, may be copied freely.

## Related formats

- [ILBM](../i/ilbm.md): the pictures it uses

## Technical specification

None found.

## Open questions and notes

dexvert knows the format but does not read it. Its author notes that the files are very small, and takes them for projects that need other files.

## Sources

- Version III: [the manual of Deluxe Video III](https://archive.org/details/deluxe-video-iii)
- Versions and years: the list of files of [Amiga applications](https://archive.org/details/CommodoreAmigaApplicationsADF)
- [Just Solve the File Format Problem: VDEO](http://justsolve.archiveteam.org/wiki/VDEO)
- [TrID's list](https://mark0.net/soft-trid-deflist.html)
- [Obligement: Deluxe Video Construction Set](http://obligement.free.fr/articles/deluxevideoconstructionset.php)
