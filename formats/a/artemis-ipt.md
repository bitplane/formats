---
id: artemis-ipt
name: "Artemis IPT"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["ipt"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Artemis IPT

A small text file that tells the Artemis visual novel engine how to put a picture together from PNG files, for example one figure with several faces.

## How to recognise it

Plain text with a table named `ipt`, for example `ipt = { mode = "diff", ... }`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | builds the picture from the PNG files, if they are at hand |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIPT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/Artemis/ImageIPT.cs): how the values are used
- [GARbro, `IPT.Language.grammar.y`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/Artemis/IPT.Language.grammar.y): the grammar of the text

## Samples

None recorded yet.

## Original software

- [Memory's Dogma CODE:01 on Steam](https://store.steampowered.com/app/386970/), 2016, Windows, with a free demo. GARbro names it as a game with this engine. Not checked that it has this format.

## Related formats

- [PNG](../p/png.md): the pictures it names
- [NekoNyan sliced PNG](../n/nekonyan-png.md): from the same engine

## Technical specification

The text is `name = { ... }`. Between the braces stand items with commas between them. An item is `word = value` or a value alone. A value is a string in double quotes with a backslash as escape, a whole number, or another pair of braces. A comma after the last item is allowed.

Used values of the table `ipt`:

| Word | Meaning |
|---|---|
| `mode` | `"cut"` or `"diff"` |
| `base` | the name of the base picture as first value, and `x`, `y`, `w`, `h` |
| items without a word | tables for the tiles, each with `id`, `file`, `x` and `y` |

With `diff` the tiles are drawn over the base picture. With `cut` they are put onto an empty canvas of the size `w` x `h`. The names lack the ending `.png`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageIPT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/Artemis/ImageIPT.cs)
- [GARbro, `IPT.Language.grammar.y`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/Artemis/IPT.Language.grammar.y)
