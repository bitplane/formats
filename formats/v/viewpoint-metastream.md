---
id: viewpoint-metastream
name: "Viewpoint scene (MTX and MTS)"
also_known_as: ["MetaStream 3", "MTS3", "Viewpoint Experience Technology", "VET"]
kinds: ["3D model or scene"]
extensions: ["mtx", "mtz", "mts"]
mime_types: []
platforms: ["Windows", "Mac OS"]
developers: ["MetaCreations", "Viewpoint Corporation"]
first_released: "<=>=1999"
date_basis: "sourced limit: the year in which MetaCreations put its money into the new MetaStream"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software"]
---

# Viewpoint scene (MTX and MTS)

Files for 3D objects on web pages, shown by the Viewpoint browser plug-in. An `.mtx` file describes the scene in XML, and an `.mts` file next to it holds the packed geometry and pictures.

## How to recognise it

The `.mtx` file is text and starts with `<MTSScene Version="`.

## Versions and variants

| Size | Meaning |
|---|---|
| Ending | Contents |
| `.mtx` | the scene as XML |
| `.mtz` | the same, compressed |
| `.mts` | compressed geometry and textures |

The converter maker Okino gives Metastream 3 (MTS3) as the older name.

## What opens it

| Program | What it does |
|---|---|
| Viewpoint Media Player | the original viewer |
| Okino PolyTrans and NuGraf | write all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Okino: [the Viewpoint VET exporter](https://www.okino.com/conv/exp_vet.htm)
- TrID: [definition for the scene file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mtx-ms.trid.xml)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

According to Okino, the `.mtx` file has the settings of the scene, the tree of objects, the camera and all animation. Names in it can't have a full stop. The `.mts` file stores only triangles, and can pack them with wavelets.

How the bytes of the `.mts` file are arranged isn't described there.

## Open questions and notes

- The first bytes of the `.mtx` file come from TrID, which learned them from 7 sample files. This is a weak source.
- `.mts` is also the ending of video files from camcorders, which have nothing to do with this.
- No free reader was found with a code search on GitHub.

## Sources

- Date: <https://en.wikipedia.org/wiki/Viewpoint_Corporation>
- [the Viewpoint VET exporter](https://www.okino.com/conv/exp_vet.htm)
- [definition for the scene file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mtx-ms.trid.xml)
