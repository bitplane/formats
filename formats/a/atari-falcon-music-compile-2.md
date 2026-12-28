---
id: atari-falcon-music-compile-2
name: "Atari Falcon Music Compile 2 (RAGC)"
also_known_as: ["RAGC"]
kinds: ["raster"]
extensions: ["ragc"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "?1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Atari Falcon Music Compile 2 (RAGC)

A picture in 256 colours for the Atari Falcon. RECOIL names the program that uses it as Falcon Music Compile 2; nothing else about it was found.

## How to recognise it

The file starts with the text `RAG-D!` and two zero bytes. The extension is `.ragc`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: the RAG-D header with a 256-colour palette of its own kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeRagc`

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Falcon Music Compile 2.

## Related formats

- [RAG-D](../r/rag-d.md): the format it is a variant of; there the colours of a pixel are spread over bit planes

## Technical specification

From RECOIL's source. Numbers are big-endian. The width is at offset 12 and the height, less one, at 14, 2 bytes each. Offset 17 holds the bits per pixel, always 8, and offset 18 the length of the palette, always 1,024 (4 bytes). The palette starts at 30, with 4 bytes per colour: red, green, an unused byte and blue. The pixels follow, one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 14904](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14904)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeRagc`
