---
id: vgapaint-386-pcx-self-extracting-picture
name: "VGAPaint 386 PCX Self-Extracting Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pcx"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "VGAPaint 386 PCX Self-Extracting Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# VGAPaint 386 PCX Self-Extracting Picture

VGAPaint 386 PCX Self-Extracting Picture (referred to here as PCX-SFX) is an unusual raster graphics file created by VGAPaint 386, an image and animation editor for DOS. For more information about VGAPaint 386, refer to [VGAPaint 386 Animation](https://fileformats.archiveteam.org/wiki/VGAPaint_386_Animation).

## How to recognise it

PCX-SFX files start with bytes `eb 0e 01 08`, and (at least for v1.4) have 
`e8 00 00 00 00 58 83 e8 15 60 8d b0` at offset 16.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- VGAPaint 386 - Refer to [VGAPaint 386 Animation](https://fileformats.archiveteam.org/wiki/VGAPaint_386_Animation)

Note: Using a hex editor to change the first two bytes from `eb 0e` to `0a 05` should be sufficient to convert the file to a valid [PCX](../p/pcx.md) file.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- VGA Paint, VGAP11; DOS; shareware
- Best starting point available: a program that writes it
- Remark: not confirmed that this is VGAPaint 386

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

A PCX-SFX file is almost a [PCX](../p/pcx.md) file, but the first two bytes are different, and it contains executable code in some otherwise-unused bytes.

The format seems to have a very narrow use case. A PCX-SFX file is not an executable file; it is essentially a fragment of machine code that could be incorporated into a computer program.

The documentation says that this feature "Saves the current picture in a special self-extracting format. To uncompress, load the file into a memory buffer the necessary size +1024, then call it in 32-bit protected mode."

## Open questions and notes

- a PCX file with its first two bytes changed
- the source of VGAPaint 386 1.3 is a public download under GPL version 2, so the writer's code can be read
- Other work: PNGCrushCS open issue #877 (VGAPaint 386 animation (VAN) and self-displaying COM/PCX programs)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VGAPaint_386_PCX_Self-Extracting_Picture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VGAPaint_386_PCX_Self-Extracting_Picture), CC0
- <https://bttr-software.de/products/vp386>
- <https://archive.org/details/msdos_VGAP11_shareware>
