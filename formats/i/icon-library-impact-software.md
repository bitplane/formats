---
id: icon-library-impact-software
name: "Icon library (Impact Software)"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icl"]
mime_types: []
platforms: ["Windows"]
developers: ["Impact Software"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Icon library (Impact Software)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Icon library (Impact Software)

ICL (Icon library) is a subtype of [Icon library](../i/icon-library.md) format, associated with Icon Manager by Impact Software.

The apparent successor to Icon Manager, Microangelo, also uses the format (but more research is needed here).

This article covers at least the ICL formats made by the known versions of Icon Manager for Windows 3.x: 1.0 through 3.6.

## How to recognise it

Refer to the Format details section above.

## Versions and variants

Icon Manager versions 1.0 to 3.6 write the format (ArchiveTeam wiki).

## What opens it

| Program | What it does |
|---|---|
| icoutils wrestool | unpacks the pictures inside |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Icon Manager
  - v3.6: [ICM36.ZIP](http://cd.textfiles.com/nightowl/nopv16/055A/ICM36.ZIP)
  - See [Icon Manager icon archive](../i/icon-manager-icon-archive.md) for more versions.
- Microangelo
  - v1.0 (1995-08-23): [muangl10.zip](http://cd.textfiles.com/smsharew6/win95/muangl10.zip)

See also [Icon library](../i/icon-library.md).

## Documentation

### More links

- [Microangelo Toolset](https://en.wikipedia.org/wiki/Microangelo_Toolset)

## Samples

- [ICOLIB2A.ZIP](http://cd.textfiles.com/cica/cica9311/WIN3/ICONS/ICOLIB2A.ZIP)
- [sonic.zip](http://cd.textfiles.com/windows-6pak/disk2/Videogame-Icons/sonic.zip)
- [icl4adc1.zip](http://cd.textfiles.com/windows-6pak/disk2/Misc-Icons/icl4adc1.zip), [icl4adc2.zip](http://cd.textfiles.com/windows-6pak/disk2/Misc-Icons/icl4adc2.zip)
- [People-Icons/](http://cd.textfiles.com/windows-6pak/disk2/People-Icons/)*.zip → *.icl

## Original software

None recorded yet.

## Related formats

- [Icon Manager icon archive](../i/icon-manager-icon-archive.md) (.ica)
- [Icon library](../i/icon-library.md)
- [Icon library (Norton Icon Editor)](../i/icon-library-norton-icon-editor.md) - similar format

## Technical specification

What the ArchiveTeam wiki says:

### Format details

ICL files are [New Executable](https://fileformats.archiveteam.org/wiki/New_Executable) files, but with most of the header fields filled with 0-valued bytes. The first 164 bytes of the file are 0 except:
- The first two bytes are ASCII "`MZ`".
- The byte at offset 60 is `0x80` (pointer to NE header).
- v3.1a and later: The two bytes at offset 126 are ASCII "`IM`".
- The two bytes at offset 128 are ASCII "`NE`".

Starting with v3.1, files are marked as being for Windows (byte at offset 182 is 0x02). Earlier versions do not indicate a target OS (0x00). (This assumes 3.1 was the next version after 2.1.)

Starting with v3.1a, there is an apparent signature: ASCII "`IM`" at offset 126, immediately preceding the standard "`NE`" signature.

ICL files are not labeled as being DLLs, though one might think they ought to be.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Icon_library_(Impact_Software)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_library_(Impact_Software)), CC0
- <https://www.nongnu.org/icoutils/>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Icon library (Impact Software))
