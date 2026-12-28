---
id: pixlr-document
name: "Pixlr document"
also_known_as: ["PXD", "PXZ"]
kinds: ["raster"]
extensions: ["pxd"]
mime_types: []
platforms: []
developers: ["Pixlr"]
first_released: "2008"
date_basis: "sourced"
registry_ids:
  just_solve: "Pixlr document"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# Pixlr document

Pixlr is a layered raster graphics format associated with the Web based Pixlr application.

## How to recognise it

`.pxd` files are packed with zlib from the first byte. `.pxz` files are ZIP files with `manifest.json` first (TrID, from 11 files).

## Versions and variants

| Kind | What it is | Source |
|---|---|---|
| `.pxd`, versions 1 to 3 | the older layered format; version 3 adds a finished copy of the picture | [dev-zzo's notes](https://gist.github.com/dev-zzo/11248826) |
| `.pxz` | the later one, a ZIP file with a `thumbnail.webp` | [Wikipedia](https://en.wikipedia.org/wiki/Pixlr) names it as the program's own format; TrID |

## What opens it

| Program | What it does |
|---|---|
| Photopea | its author says it opens `.pxd` with layer masks, text and styles; runs in the browser; closed source |
| Pixlr | the format's own program |

No open source reader was found. Nothing here was tested by opening files.

## Documentation

- Specification: <https://web.archive.org/web/20150110191222/http://apps.pixlr.com/developer/pxd> (archived copy)
- Notes: limited documentation by Pixlr; layout written up by dev-zzo

### More links

- [Pixlr](https://en.wikipedia.org/wiki/Pixlr)

## Samples

None recorded yet.

## Original software

- Pixlr; web browser; online program

## Related formats

- [Pixelmator Pro document](../p/pixelmator-pro.md): another format with the extension `.pxd`

## Technical specification

High byte first, after unpacking. This follows two sets of notes made by studying files.

What the ArchiveTeam wiki says:

### History

Pixlr was founded in 2008. It was acquired by Autodesk in 2011, then by 123RF in 2017<https://web.archive.org/web/20191222132407/https://www.123rf.com/pressroom/press-20170424.php> (archived copy).

### Format Specification

[pixlr.com limited documentation](https://web.archive.org/web/20150110191222/http://apps.pixlr.com/developer/pxd) (archived copy)
<i>
Pixlr document format
The pixlr format is a compressed binary format, why we choose this and not a xml/jpg ish format is due to many reasons.
It all comes down to quality, speed and file size.
The pxd file is compressed with [zlib](https://fileformats.archiveteam.org/wiki/zlib) to reduce the file size.
The uncompressed data are then ordered into two main sections. The Header and the Layer section.
The header includes, pxd version, color-mode, width, height and number of layers.
</i>

```
Reverse engineered information (after inflating the file):

2 bytes - version = 3
2 bytes - colorMode = 0
4 bytes - width
4 bytes - height
2 bytes - numLayers
4 bytes - The total size of the layers in bytes

for every layer
  4 bytes - total layer size in bytes
  2 bytes - namelen
  n bytes - name
  1 byte - layer type: 0=bitmap, 1=text (text layer also contains bitmap)

  4 bytes - layer x-pos
  4 bytes - layer y-pos
  4 bytes - layer width
  4 bytes - layer height
  1 byte - opacity (0..100)
  1 byte - visible
  2 bytes - blendmode

  4 bytes - size in bytes of layer bitmap data
  n bytes - layer bitmap data in ARGB format (not premultiplied)

  4 bytes - size in bytes of layer mask data (0 if no mask)
  1 byte - number of layer style effects
  for every effect
     4 bytes - size in bytes of effect data
     1 byte - type of effect
     n bytes - effect data (TODO)
  end every effect

  2 bytes - unknown
  if text layer
    text + font data (TODO)
  end if

end every layer

(TODO: Merged image data may be at the end ?)

```

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1072](https://github.com/Hawkynt/PNGCrushCS/issues/1072)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pixlr_document>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixlr_document), CC0
- <https://web.archive.org/web/20150110191222/http://apps.pixlr.com/developer/pxd> (archived copy)
- <https://gist.github.com/dev-zzo/11248826>
- <https://en.wikipedia.org/wiki/Pixlr>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Pixlr Zipped layered image)
