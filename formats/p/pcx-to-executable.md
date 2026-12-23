---
id: pcx-to-executable
name: "PCX-to-Executable"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Birken Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "PCX-to-Executable"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "reverse engineering", "specification"]
---

# PCX-to-Executable

PCX-to-Executable (long name: Birken Software's PCX-TO-EXECUTABLE Converter; short name: PCX2EXE) is a DOS utility that converts a [PCX](../p/pcx.md) image file to an [EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) file that, when executed, displays the image. It was developed Birken Software.

Only 256-color 320x200 images are supported.

## How to recognise it

Undetermined. The generated files don't appear to have any deliberate signatures. A known version could easily be identified; see the "Format details" section above.

## Versions and variants

Only version 1.00 is known.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PCX-to-Executable v1.00](http://cd.textfiles.com/psl/pslmonthly25/words/dos/gr_tools/p2e.zip)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- PCX-to-Executable 1.00; DOS; shareware
- Best starting point available: a program that writes it

## Related formats

- [PCX](../p/pcx.md): stored whole inside the file
- Three other programs called PCX2EXE: [Arminio Grgic](../p/pcx2exe-arminio-grgic.md), [F. del Pozo](../p/pcx2exe-f-del-pozo.md), [Mike Williams](../p/pcx2exe-mike-williams.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

PCX-to-Executable v1.00 (unregistered) has an issue that causes it to reject many PCX files that should be compatible with it: It requires the "resolution" field to be exactly 320x200. That is, the bytes at offset 12 need to be `40 01 c8 00`. This is an unimportant and poorly-documented field that it ought to ignore.

### Format details

A file made by v1.00 (unregistered) appears to consist of a 17891-byte executable module that is always the same, then a copy of the original PCX file, and ending with 4 bytes giving the size of the PCX file.

## Open questions and notes

- If the wiki's description is right, no special decoder is needed: the PCX file can be cut out unchanged. No program was found that does it.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCX-to-Executable>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCX-to-Executable), CC0
