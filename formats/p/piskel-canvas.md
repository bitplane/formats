---
id: piskel-canvas
name: "Piskel canvas"
also_known_as: []
kinds: ["animation"]
extensions: ["piskel"]
mime_types: ["image/png+json"]
platforms: []
developers: ["Piskel"]
first_released: "~2013"
date_basis: "estimate, with a sourced limit of >=2012"
registry_ids:
  just_solve: "Piskel canvas"
  pronom: []
  wikidata: ["Q101250905"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# Piskel canvas

<!--
| subcat2             = Animated image formats
| subcat3             = Raster Graphics Formats
| subcat4             = Icon, Cursor, and Avatar files
| subcat5             = Metadata Formats
-->

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Piskel | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Piskel

#### Creation

- Piskel

#### Playback

- Piskel

## Documentation

### More links

- <https://piskelapp.com>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Description

.piskel files are containers produced by the cross-platform Piskel graphics editor for still and animated pixel art. It is [JSON](https://fileformats.archiveteam.org/wiki/JSON)-based and internally encodes the images or frames of the animated image as [base-64d](https://fileformats.archiveteam.org/wiki/Base64) [PNG](../p/png.md)s.

### Information

- <https://github.com/piskelapp/piskel>

### Example

```
<nowiki>
{
    "modelVersion": 1,
    "piskel": {
        "name": "example",
        "description": "exemplary",
        "fps": 12,
        "height": 32,
        "width": 32,
        "layers": [
            "{\"name\":\"Layer 1\",\"opacity\":1,\"frameCount\":1,\"chunks\":[{\"layout\":[[0]],\"base64PNG\":\"data:image/png;base64,iVBORw0KGgoAAA\"}"
        ]
    }
}
</nowiki>
```

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/piskelapp/piskel>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Piskel_canvas), CC0
- <https://github.com/piskelapp/piskel>
