---
id: cyber-paint-cell
name: "Cyber Paint Cell"
also_known_as: []
kinds: ["raster"]
extensions: ["cel"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Cyber Paint Cell"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cyberPaintCel"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Cyber Paint Cell

Cyber Paint Cell (CEL) is a raster graphics format associated with the Cyber Paint application for Atari ST computers.

## How to recognise it

```
Cyber Paint Cell    *.CEL

Saved much like a sequence frame, however some fields are not used.
They can be any size up to 320x200.

1 word      magic [$FFFF]
1 word      resolution [always 0 = low res]
16 words    palette
12 bytes    filename [usually "        .   "]
1 word      limits [not used]
1 word      speed [not used]
1 word      steps [not used]
1 word      x offset [0 - 319]
1 word      y offset [0 - 199]
1 word      width in pixels [max. 320]
1 word      height in pixels [max. 200]
1 byte      operation [always 0 = copy]
1 byte      storage method [always 0 = uncompressed]
1 long      length of data in bytes
30 bytes    reserved
30 bytes    padding
--------
128 bytes   total for header

? bytes     image data

The image data is always uncompressed and is simply copied onto the 
screen at position (x, y) specified in the header.
```

Names other tools give it: `Cyber Paint Cell animation`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: header with size and palette, plain 16 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Cyber Paint history](http://doudoroff.com/atari/cyberpaint.html)
- [Cyber_Paint_Cell_file_format](https://web.archive.org/web/20191231150330/<http://www.atari-wiki.com/index.php/Cyber_Paint_Cell_file_format)>

## Samples

- [dexvert samples: cyberPaintCel](https://sembiance.com/fileFormatSamples/image/cyberPaintCel/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Cyber_Paint_Cell>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cyber_Paint_Cell), CC0
- [dexvert: `src/format/image/cyberPaintCel.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cyberPaintCel.js)
- [recoil: `recoil.fu` line 13038](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13038)
