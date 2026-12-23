---
id: vgapaint-386-pcx-self-extracting-picture
name: "VGAPaint 386 PCX Self-Extracting Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pcx"]
mime_types: []
platforms: ["DOS"]
developers: ["Avery Lee"]
first_released: "1996"
date_basis: "estimate, with a sourced limit of <=1998"
registry_ids:
  just_solve: "VGAPaint 386 PCX Self-Extracting Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples"]
---

# VGAPaint 386 PCX Self-Extracting Picture

A [PCX](../p/pcx.md) picture with a small piece of program code in its header. Another program could load the file and call that code to unpack the picture. VGAPaint 386, a DOS paint program by Avery Lee, could save them.

## How to recognise it

PCX-SFX files start with bytes `eb 0e 01 08`, and (at least for v1.4) have 
`e8 00 00 00 00 58 83 e8 15 60 8d b0` at offset 16.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### From the ArchiveTeam wiki

- VGAPaint 386 - Refer to [VGAPaint 386 Animation](https://fileformats.archiveteam.org/wiki/VGAPaint_386_Animation)

Note: Using a hex editor to change the first two bytes from `eb 0e` to `0a 05` should be sufficient to convert the file to a valid [PCX](../p/pcx.md) file.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [VGAPaint 386](https://www.bttr-software.de/products/vp386/): program and source code, under the GPL version 2

## Related formats

- [PCX](../p/pcx.md): the same file, but for the first two bytes and the code
- [VGAPaint 386 COM Program](../v/vgapaint-386-com-program.md): from the same program

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

A PCX-SFX file is almost a [PCX](../p/pcx.md) file, but the first two bytes are different, and it contains executable code in some otherwise-unused bytes.

The format seems to have a very narrow use case. A PCX-SFX file is not an executable file; it is essentially a fragment of machine code that could be incorporated into a computer program.

The documentation says that this feature "Saves the current picture in a special self-extracting format. To uncompress, load the file into a memory buffer the necessary size +1024, then call it in 32-bit protected mode."

## Open questions and notes

- The source code of the program is public, so more can be learnt from it. That was not done for this page.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VGAPaint_386_PCX_Self-Extracting_Picture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VGAPaint_386_PCX_Self-Extracting_Picture), CC0
- <https://bttr-software.de/products/vp386>
- [BTTR Software: VGAPaint 386](https://www.bttr-software.de/products/vp386/)
