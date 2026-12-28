---
id: cadlink-cdl
name: "CADlink drawing (CDL)"
also_known_as: ["CDL", "SignLab drawing", "EngraveLab workspace"]
kinds: ["vector"]
extensions: ["cdl"]
mime_types: []
platforms: ["Windows"]
developers: ["CADlink Technology Corporation"]
first_released: "<=1993"
date_basis: "sourced limit: dates of the clip art on the SignLab 3.10 disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# CADlink drawing (CDL)

The drawing file of CADlink's programs for sign making and engraving, SignLab and EngraveLab. It holds the whole workspace, and CADlink's clip art comes in it too.

## How to recognise it

The file starts with the text `Cadlink Version 1.0`, then the bytes 0D 0A 1A (hexadecimal). Seen in three samples of 1993 and 1994. Files of later versions were not looked at.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SignLab (CADlink; Windows) | makes, reads and writes the drawings |
| EngraveLab (CADlink; Windows) | the same; its workspace is saved as `.cdl` |

## Documentation

- [SignLab 8 user guide](https://archive.org/details/manualzilla-id-6908969), French, 2008: import, templates, linked pictures
- [SignLab 7 user guide](https://archive.org/details/manualzilla-id-6909121), French, March 2004
- [EngraveLab e6 user guide](https://archive.org/details/manualzilla-id-5741270), English, October 2002: saving and backup files
- [Help of LaserDRAW and EngraveLab](https://archive.org/details/manualzilla-id-6793923), German
- `EngraveLab9_UserGuide_lowres.pdf`, user guide of EngraveLab 9, in `ftp.cadlink.com/pub/EngraveLab/90/Marketing/` on the [copy of the FTP server](https://archive.org/details/2017.01.ftp.cadlink.com)

They tell what the files hold, not how they are built.

## Samples

1196 clip art files in the folder `CLIPART` of `CADLINK.ISO`, on [the SignLab 3.10 item](https://archive.org/details/signlab-3.1), from 1993 and 1994. Three small ones, whose first bytes were looked at:

- [BORD0037.CDL](https://archive.org/download/signlab-3.1/CADLINK.ISO/CLIPART%2FBORDER%2FBORD0037.CDL), 519 bytes
- [ANIMAL08.CDL](https://archive.org/download/signlab-3.1/CADLINK.ISO/CLIPART%2FANIMAL%2FANIMAL08.CDL), 1018 bytes
- [ANIMAL02.CDL](https://archive.org/download/signlab-3.1/CADLINK.ISO/CLIPART%2FANIMAL%2FANIMAL02.CDL), 2334 bytes

[Copy of CADlink's FTP server](https://archive.org/details/2017.01.ftp.cadlink.com), January 2017, one TAR file of 49 GB with a [list of its files](https://archive.org/download/2017.01.ftp.cadlink.com/2017.01.ftp.cadlink.com.tar.txt): 76 drawings, templates for signs by the American rules for the disabled (ADA). They lie in `ftp.cadlink.com/pub/CADlink/Tech/Temp/ADA Templates/`:

| Folder | Files |
|---|---|
| `Standard Pictogram and Arrows` | 26, such as `ELEVATOR.CDL`, `NO SMOKING.CDL`, `UP ARROW.CDL` |
| `Type 1 - Restroom Identification Signs` | 9, `TYPE 1A.CDL` to `TYPE 1J.CDL`, without 1I |
| `Type 2 - Room Area Identification Signs` | 12, `TYPE 2A.CDL` to `TYPE 2M.CDL`, without 2I |
| `Type 3 - Window Signs` | 3, `TYPE 3A.CDL` to `TYPE 3C.CDL` |
| `Type 5 - Directional Signs` | 2, `TYPE 5G.CDL` and `TYPE 5H.CDL` |
| `Type 7 - Name Plates` | 4, `TYPE 7A.CDL` to `TYPE 7D.CDL` |
| `Type 8 - Communication ID Signs` | 4, `TYPE 8A.CDL` to `TYPE 8D.CDL` |
| `Type 9 - Stair, Elevator, Escalator Signs` | 8, `TYPE 9A.CDL` to `TYPE 9H.CDL` |
| `Type 10 - Special Use Directional Signs` | 8, `TYPE 10A.CDL` to `TYPE 10H.CDL` |

## Original software

- [SignLab 3.10](https://archive.org/details/signlab-3.1), August 1994, Windows 3.x and 9x: setup disks, a disk of samples and the CD with fonts and clip art. It needs a licence key and a dongle.
- Trials on the [copy of CADlink's FTP server](https://archive.org/details/2017.01.ftp.cadlink.com), Windows, in `ftp.cadlink.com/pub/commercialrelease/trial/`: `SL10Trial.exe` (by its name SignLab 10), `EL91_trial.exe` (EngraveLab 9.1). In `pub/EngraveLab/90/`: `EL90_OnlineTrial_ENU.exe` and `EL91_Trial.exe`
- Other versions there: `SL10_Build5.zip`, `SL91_Build8.zip`, `sl91build1.zip` and `sl90b2.zip` in `pub/commercialrelease/`; EngraveLab 6.1, 7.1 and 8.0 in `pub/EngraveLab/61`, `71` and `80`. By their names they are not trials

## Related formats

None known.

## Technical specification

Not known. After the text the samples look packed.

## Open questions and notes

- Saving can also make a backup with the ending `.bak` and the same name, says the EngraveLab guide.
- A linked picture isn't in the file, unless the drawing is saved with the command that embeds it.
- Templates are ordinary `.cdl` files with fields that fill themselves in, such as the date.

## Sources

- [SignLab 8 user guide](https://archive.org/details/manualzilla-id-6908969)
- [SignLab 7 user guide](https://archive.org/details/manualzilla-id-6909121)
- [EngraveLab e6 user guide](https://archive.org/details/manualzilla-id-5741270)
- [Help of LaserDRAW and EngraveLab](https://archive.org/details/manualzilla-id-6793923)
- [Copy of CADlink's FTP server](https://archive.org/details/2017.01.ftp.cadlink.com)
