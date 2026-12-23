---
id: sdw-amidraw
name: "SDW (AmiDraw)"
also_known_as: []
kinds: ["vector"]
extensions: ["sdw"]
mime_types: []
platforms: ["Windows"]
developers: ["Samna, later Lotus"]
first_released: "~1990"
date_basis: "sourced"
registry_ids:
  just_solve: "SDW (AmiDraw)"
  pronom: ["x-fmt/290"]
  wikidata: []
  loc: []
  dexvert: ["amiDrawSDW"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# SDW (AmiDraw)

SDW is a vector graphics format associated with [Ami Pro](https://fileformats.archiveteam.org/wiki/Ami_Pro) and [Lotus Word Pro](https://fileformats.archiveteam.org/wiki/Lotus_Word_Pro).

At least some versions are associated with something called AmiDraw (a component of Ami Pro? or maybe AmiDraw is the name of the format?).

## How to recognise it

TrID knows two kinds: `SM` with the byte 1 at offset 3 (from 172 files), and `AMI_METAFILE_FORMAT VERSION` (from 2 files).

## Versions and variants

The two beginnings above are the only known kinds.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Oracle Outside In (commercial SDK) | needs a closed or Windows-only part: "Ami Draw (SDW)" |
| keyViewPro | an old Windows viewer; dexvert uses it to convert these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [Lotus SmartSuite Millennium Edition](https://archive.org/details/LotusSmartSuiteMillennium) (CD image from archive.org) → Lotus/WORDPRO/GRAPHICS/*.SDW
- [Lotus Ami Pro Collection](https://archive.org/details/LotusAmiProCollection) (from archive.org) → "Lotus AmiPro 1.2 -Spanish - Windows 2.x.zip" → DISK3/DRAWSYM.ZIP
- [dexvert samples: amiDrawSDW](https://sembiance.com/fileFormatSamples/image/amiDrawSDW/)

## Original software

- Lotus Ami Pro 1.2, 3.0 and 3.1; Windows 16-bit; full program
- Where: Lotus Ami Pro 1.2 for Windows is on archive.org; KeyView Pro, the converter dexvert runs, is there as KeyViewPro
- Best starting point available: a program that writes it
- Remark: KeyView Pro, a third party's viewer, is on archive.org too

## Related formats

None known. StarWriter documents also use `.sdw`, but are not drawings.

## Technical specification

Not known.

## Open questions and notes

- text header "AMI_METAFILE_FORMAT VERSION"
- PRONOM has only an outline record
- Other work: PNGCrushCS open issue #898 (AmiDraw SDW)

## Sources

- Date: <https://en.wikipedia.org/wiki/Am%C3%AD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SDW_(AmiDraw)), CC0
- <https://docs.oracle.com/cd/E29542_01/doc.1111/e26693/dc_file_formats.htm>
- [dexvert: `src/format/image/amiDrawSDW.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/amiDrawSDW.js)
- <https://archive.org/details/KeyViewPro/>
- <https://pronom.nationalarchives.gov.uk/x-fmt/290>
- <https://archive.org/details/lotus-ami-pro-3.1>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (AmiDraw Drawing)
