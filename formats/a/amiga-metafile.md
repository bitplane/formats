---
id: amiga-metafile
name: "Amiga Metafile"
also_known_as: ["AMF", "AMFF", "AmigaMetaFile"]
kinds: ["vector"]
extensions: ["amf"]
mime_types: []
platforms: ["Amiga"]
developers: ["Henk Jonas"]
first_released: "1997"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "Amiga Metafile"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amf"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification"]
---

# Amiga Metafile

A vector format for the Amiga by Henk Jonas, who compares it to Windows metafiles. It stores drawing commands in coordinates that do not depend on the screen. It comes with a library that can play the commands in a window or turn them into other formats.

## How to recognise it

Files begin with `'F' 'O' 'R' 'M' ?? ?? ?? ?? 'A' 'M' 'F' 'F'`.

Names other tools give it: `IFF data, AMFF AmigaMetaFile format`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [MetaView](http://cd.textfiles.com/amigaplus/sonderheft26/PublicDomain/Anwendungen/MetaView/) (Amiga software)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [AmigaMetaFile 6.0 on Aminet](https://aminet.net/util/libs/AmigaMetaFile.readme): the package holds the format description, a library and a viewer with source. The archive was not opened for this page

## Samples

- <http://cd.textfiles.com/amigaacs/.../MetaView/examples/AMF/>(http://cd.textfiles.com/amigaacs/amigaacs199804/Utilities/CommercialDemos/ArtStudioPro/Tools/MetaView/examples/AMF/)
- [dexvert samples: amf](https://sembiance.com/fileFormatSamples/image/amf/)

## Original software

- [MetaView 2.8](http://cd.textfiles.com/amigaplus/sonderheft26/PublicDomain/Anwendungen/MetaView/MetaView.readme), December 1999, also by Henk Jonas; Amiga; shareware; reads and writes AMF and converts many other vector formats

## Related formats

- [IFF ILBM](../i/ilbm.md): the same container, with another content

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Aminet: AmigaMetaFile 6.0](https://aminet.net/util/libs/AmigaMetaFile.readme) (package dated 7 May 1997)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Amiga_Metafile), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [Aminet: AmigaMetaFile readme](https://aminet.net/util/libs/AmigaMetaFile.readme)
- [MetaView readme](http://cd.textfiles.com/amigaplus/sonderheft26/PublicDomain/Anwendungen/MetaView/MetaView.readme)
