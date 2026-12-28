---
id: interleaf-image
name: "Interleaf image"
also_known_as: []
kinds: ["raster"]
extensions: ["iimg", "img"]
mime_types: []
platforms: []
developers: ["Interleaf"]
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Interleaf image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["interleafImage"]
opened_by: "library"
status: researched
needs: ["specification", "samples"]
---

# Interleaf image

Interleaf image (or Interleaf bitmap, Ileaf image, etc.) is a raster image format associated with the Interleaf document creation software.

## How to recognise it

An Interleaf image file begins with signature bytes `89 4F 50 53`.

Names other tools give it: `Interleaf image`, `Interleaf Image`, `Interleaf :iimg:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `leaftoppm`, `ppmtoleaf` | reads and writes |
| XnView | named in its format list, depth unknown |
| Konvertor | listed by the ArchiveTeam wiki |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: leaftoppm](https://netpbm.sourceforge.net/doc/leaftoppm.html)

## Samples

- [dexvert samples: interleafImage](https://sembiance.com/fileFormatSamples/image/interleafImage/)

## Original software

- Interleaf, a program for technical books (not looked for)
- [Netpbm: ppmtoleaf](https://netpbm.sourceforge.net/doc/ppmtoleaf.html), open source; writes the format

## Related formats

- [Interleaf and QuickSilver document](../q/quicksilver-document.md): documents of the same program

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Interleaf_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Interleaf_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/interleafImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/interleafImage.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 216
- [Netpbm: leaftoppm](https://netpbm.sourceforge.net/doc/leaftoppm.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Interleaf Image bitmap)
