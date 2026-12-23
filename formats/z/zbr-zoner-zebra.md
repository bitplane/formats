---
id: zbr-zoner-zebra
name: "ZBR (Zoner Zebra)"
also_known_as: []
kinds: ["vector"]
extensions: ["zbr"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ZBR (Zoner Zebra)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zbr"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "original software", "reverse engineering"]
---

# ZBR (Zoner Zebra)

ZBR (Zoner Zebra Metafile) is a vector graphics file format associated with Zebra for Windows, a vector graphics editor for Windows 3.1, by Zoner Software.

See also [ZMF](../z/zmf-zoner.md), another Zoner vector graphics format.

## How to recognise it

Files begin with `9a 02`.

Names other tools give it: `Zebra metafile`, `deark: zbr`, `Zebra Metafile Preview :zbr:`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark | preview only |
| XnView | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView) - Can display the preview image.

## Documentation

### More links

- [ZBR File Format Summary](https://www.fileformat.info/format/zbr/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Archive of ZBR file format information](https://web.archive.org/web/19970606135058/<http://www.zoner.com:80/us/zbr_ff.htm)>, from archive.org
- [Archive of Zebra website](https://web.archive.org/web/19970606135424/<http://www.zoner.com:80/us/Zebrawin.htm)>, from archive.org

## Samples

- <http://www.fileformat.info/format/zbr/sample/index.htm>
- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf): src/test/data/zebra.zbr
- [dexvert samples: zbr](https://sembiance.com/fileFormatSamples/image/zbr/)

## Original software

- Zebra for Windows; Windows 16-bit
- Where: no copy found by title on archive.org
- Best starting point available: only sample files
- Remark: no copy found

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Each file also contains a 100×100 pixel "preview" bitmap image.

## Open questions and notes

- uncompressed little-endian metafile, per the Encyclopedia of Graphics File Formats
- PNGCrushCS also reads only the 100 by 100 preview
- the archive.org hits are for later Zoner programs, not Zebra

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZBR_(Zoner_Zebra)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 855
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 505
- data/p3/obtain/hits.json
- <https://www.fileformat.info/format/zbr/egff.htm>
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/ZonerBrush>
