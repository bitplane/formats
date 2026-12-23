---
id: netpic
name: "NETPIC (Jim Tucker)"
also_known_as: []
kinds: ["raster"]
extensions: ["npx"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "NETPIC (Jim Tucker)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["netpic"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# NETPIC (Jim Tucker)

NETPIC is a DOS utility developed by Jim Tucker. Its main feature is to convert a [GIF](../g/gif.md) image file to a [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file that, when executed, displays the image.

## How to recognise it

Note that some versions, notably 2.00 and 3.10, have not been located for evaluation. We'll assume the text wrapper has been deleted or suppressed, though robust identification would have to account for it.

Binary-encoded GIF→COM files for all versions apparently start with bytes `f6 06 2f 01 ff 74 ?? ba 15 01 b4 09 cd 21 b4 07`.

Version 1.x ASCII-encoded GIF→COM (NPX) files, without the wrapper, start with "`NETPIC.COM`" (which apparently is valid x86 machine code).

Version 3.02 ASCII-encoded GIF→COM (NPX) files, without the wrapper, start with "`ZRX-sm-sm-Z`". The string "`NETPIC_COPYRIGHT_1995_BY_JIM_TUCKER`" appears in the file, at offset 462 by default, or offset 396 for 3→4 encoding (`-3` option).

Version 3.20-4.20 ASCII-encoded GIF→COM (NPX) files, without the wrapper, start with "`XPPPYZIQD`". This does not distinguish them from [NETSEND](https://fileformats.archiveteam.org/wiki/NETSEND) and some [NETRUN](https://fileformats.archiveteam.org/wiki/NETRUN) files. Files made by NETPIC apparently have "`NETPIC`" at offset 47.

The ASCII-encoded arbitrary COM files from v1.0's `-w` option, without the wrapper, start with "`COM-PRG.COM`". This does not distinguish them from older [NETRUN](https://fileformats.archiveteam.org/wiki/NETRUN) files. Files made by NETPIC have "`NETPIC`" at offset 520.

Names other tools give it: `16bit COM NETPIC converted GIF`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dosEXEScreenshot (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [NETPIC v1.0d](http://cd.textfiles.com/nopv16/029A/NETPIC10.ZIP) (Also uses version number "1.0e", via the NETPIC-S.COM file created with the `-!` option.)
- NETPIC v1.4A (1995-04-07): [DP TOOL CLUB CD ASCQ](https://archive.org/details/cd-ascq) → CD_ASCQ_22_0695.iso → VRAC/NETPIC14.ZIP
- NETPIC v1.41 (1995-04-29): [Joystick_Magazine_-_Hors-Serie_Numero_08_CD_-_Avril_1996](https://archive.org/details/Joystick_Magazine_-_Hors-Serie_Numero_08_CD_-_Avril_1996) → cd3.iso → GRAPHISM/DOS/NETPIC14.ZIP
- NETPIC v3.02: [Hot Shareware 1](https://archive.org/details/hot-shareware-01) → AREA103/NETPIC30.ZIP
- [NETPIC v3.20](http://cd.textfiles.com/simtel/simtel9510/disk1/DISC1/GRAPHICS/NETPIC32.ZIP) - Includes a partial change log in the NETPIC.TXT file.
- [NETPIC v4.20](https://www.sac.sk/download/graph/netpic42.zip)

## Documentation

None found yet.

## Samples

- [dexvert samples: netpic](https://sembiance.com/fileFormatSamples/image/netpic/)

## Original software

- NETPIC 1.0d and 1.4; DOS; shareware
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

The generated COM file can optionally use an ASCII-only encoding suitable for inclusion in an email. See [Executable envelopes](https://fileformats.archiveteam.org/wiki/Executable_envelopes) for other executable formats of this sort.

Early versions (pre-v1.3) have a `-w` option to encode an arbitrary COM file in an ASCII-only format. There is also a `-e` option, to recover the original binary COM file. Later, this feature was moved to a separate [NETRUN](https://fileformats.archiveteam.org/wiki/NETRUN) utility.

ASCII-encoded files are normally wrapped in some plain text instructions, telling you to use a text editor to save the payload data to a .COM file. Most versions have a `-z` option to omit the wrapper, producing a file that can be executed directly (though you may have to rename it to end in ".COM").

Versions 2.00 through 3.02 support two different encodings: the default "4→5" encoding, and a "3→4" encoding that can be selected with the `-3` option.

Versions 2.00+ include an NPX2GIF utility that converts an executable image file back to a GIF file.

## Open questions and notes

- Other work: PNGCrushCS open issue #846 (NETPIC (Jim Tucker))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/NETPIC_(Jim_Tucker)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NETPIC_(Jim_Tucker)), CC0
- [dexvert: `src/format/image/netpic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/netpic.js)
- data/p3/obtain/hits.json
