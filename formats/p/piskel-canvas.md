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
status: researched
needs: ["date", "samples"]
---

# Piskel canvas

The project format of Piskel, a free web program for drawing pixel art and small animations.

## How to recognise it

A JSON text file with the keys `modelVersion` and `piskel`.

## Versions and variants

| Version | What changed |
|---|---|
| 0 | the first form, read by its own code |
| 1 | has `modelVersion` 1; no name, description or speed |
| current | adds name, description and frames per second; layers can be cut into several PNG pieces; frames can be marked hidden |

From [Piskel's source](https://github.com/piskelapp/piskel/tree/2c7bf4d8d7532fc6767b96331c4ee68796fdd81b/src/js/utils/serialization).

## What opens it

| Program | What it does |
|---|---|
| Piskel | the format's own program; reads all versions and writes the current one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Piskel: `Serializer.ts` and `Deserializer.ts`](https://github.com/piskelapp/piskel/tree/2c7bf4d8d7532fc6767b96331c4ee68796fdd81b/src/js/utils/serialization)
- <https://piskelapp.com>

## Samples

None recorded yet.

## Original software

- [Piskel](https://www.piskelapp.com), runs in the browser; writes the format

## Related formats

- [PNG](../p/png.md): the pictures inside

## Technical specification

The file gives the width, height, speed and a list of layers. Each layer is itself a piece of JSON stored as text, with its name, opacity, number of frames and one or more PNG pictures in base64. A `layout` table says which frames each PNG holds.

What the ArchiveTeam wiki says:

### Description

.piskel files are containers produced by the cross-platform Piskel graphics editor for still and animated pixel art. It is [JSON](https://fileformats.archiveteam.org/wiki/JSON)-based and internally encodes the images or frames of the animated image as [base-64d](https://fileformats.archiveteam.org/wiki/Base64) [PNG](../p/png.md)s.

### Information

- <https://github.com/piskelapp/piskel>

### Example

```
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
```

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/piskelapp/piskel>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Piskel_canvas), CC0
- <https://github.com/piskelapp/piskel>
- <https://github.com/piskelapp/piskel/tree/2c7bf4d8d7532fc6767b96331c4ee68796fdd81b/src/js/utils/serialization>
