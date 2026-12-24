---
id: excalidraw
name: "Excalidraw drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["excalidraw"]
mime_types: []
platforms: ["Web"]
developers: ["Excalidraw"]
first_released: ">=2020"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Excalidraw drawing

The file of Excalidraw, a drawing board in the web browser with a hand-drawn look. It is a JSON text with a list of shapes. The wobbly lines aren't stored: the program draws them again from the shape and a starting number for chance.

## How to recognise it

A JSON object with `"type": "excalidraw"`, usually followed by `"version": 2` and `"source"`. On the clipboard the type is `"excalidraw/clipboard"`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Excalidraw](https://github.com/excalidraw/excalidraw/blob/c2afe49b0c37eef1983e65fc6a4a15d873a1fd0c/packages/element/src/types.ts) | its own program, free and with source. The repository has files for coding assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JSON schema](https://docs.excalidraw.com/docs/codebase/json-schema): the outer parts of the file, by the makers.
- [types.ts](https://github.com/excalidraw/excalidraw/blob/c2afe49b0c37eef1983e65fc6a4a15d873a1fd0c/packages/element/src/types.ts): the fields of every kind of shape.

## Samples

None recorded yet.

## Original software

- [Excalidraw](https://excalidraw.com/), in the browser.

## Related formats

None known.

## Technical specification

| Key | Content |
| --- | --- |
| `type` | `excalidraw` |
| `version` | Number of the file format, 2 |
| `source` | Address of the program that wrote it |
| `elements` | List of the shapes |
| `appState` | Settings of the drawing board, such as background colour and grid |
| `files` | Pictures, by their ID |

**Every shape** has `id`, `type`, `x`, `y`, `width`, `height` and `angle` (in radians). Its look is given by `strokeColor`, `backgroundColor`, `fillStyle`, `strokeWidth`, `strokeStyle`, `roughness`, `roundness` and `opacity` (0 to 100). `seed` is the starting number for the wobble, so the same shape always looks the same. `groupIds`, `frameId` and `boundElements` tie shapes together; `isDeleted` marks one that was removed.

**Types:**

- `rectangle`, `diamond`, `ellipse`, `stickynote`: closed shapes.
- `line` and `arrow`: `points`, counted from the shape's `x` and `y`; the marks at both ends; for an arrow the shapes to which its ends are tied, and `elbowed` for right angles.
- `freedraw`: `points` and the `pressures` of the pen, or `simulatePressure`.
- `text`: `text`, `originalText`, `fontSize`, `fontFamily`, `lineHeight`, and the alignment.
- `image`: `fileId`, `scale` (−1 for a mirrored picture) and `crop`.
- `frame`, `magicframe`, `embeddable` and `iframe`: areas that hold other shapes or web pages.

**Pictures.** Each entry of `files` has `mimeType`, `id`, `dataURL` (the whole picture in Base64) and `created`, a time in milliseconds.

## Open questions and notes

- The program can also put this text into the PNG and SVG files it writes. How it does so wasn't checked for this page.

## Sources

- [Wikipedia: Excalidraw](https://en.wikipedia.org/wiki/Excalidraw): the first release on 1 January 2020.
- [JSON schema](https://docs.excalidraw.com/docs/codebase/json-schema)
- [types.ts](https://github.com/excalidraw/excalidraw/blob/c2afe49b0c37eef1983e65fc6a4a15d873a1fd0c/packages/element/src/types.ts)
