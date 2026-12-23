---
id: lepton
name: "Lepton"
also_known_as: []
kinds: ["raster"]
extensions: ["lep", "ujg"]
mime_types: []
platforms: []
developers: []
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "Lepton"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification", "samples"]
---

# Lepton

Lepton is a special-purpose compression algorithm and file format, developed by Dropbox. It only compresses [JPEG](../j/jpeg.md) files.

## How to recognise it

Files begin with `0xcf 0x84` (lepton), or  `0xce 0xb6` (zlib compressed lepton).

The lepton software appears to also support a format it calls "UJG", which starts with ASCII "`UJ`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, with conditions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Lepton announcement](https://blogs.dropbox.com/tech/2016/07/lepton-image-compression-saving-22-losslessly-from-images-at-15mbs/)
- [GitHub repository](https://github.com/dropbox/lepton)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- ImageMagick only calls the outside program lepton

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lepton>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lepton), CC0
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
