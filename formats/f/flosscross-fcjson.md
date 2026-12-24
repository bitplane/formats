---
id: flosscross-fcjson
name: "FlossCross pattern (FCJSON)"
also_known_as: []
kinds: ["vector"]
extensions: ["fcjson"]
mime_types: []
platforms: ["Web"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# FlossCross pattern (FCJSON)

The chart of FlossCross, a free cross stitch program that runs in a web browser. It can start from a photo. The program keeps charts in the browser, and this is the file to save one.

## How to recognise it

A JSON text that starts with `{"sv":1,"v":`.

## Versions and variants

None recorded. The numbers after `sv` and `v` look like versions.

## What opens it

| Program | What it does |
|---|---|
| [FlossCross](https://flosscross.com/) | reads and writes |
| [Crosstela](https://crosstela.com/handbook/formats/) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two searches found no description and no open reader. As JSON, it can be read by eye.

## Samples

None recorded yet. FlossCross makes them for free, without an account.

## Original software

- [FlossCross](https://flosscross.com/), on the web

## Related formats

- [Open Cross Stitch](../o/open-cross-stitch.md): FlossCross reads and writes it as well

## Technical specification

JSON. TrID found these words in all the files it was shown, without regard to capitals: `info`, `title`, `description`, `width`, `height`, `cloth`, `layers`, `crossIndexes`, `crossStrands`, `flossIndexes`, `backstitch`, `bsStrands`, `symbol`, `images`, `sources`, `modelId`, `texture`, `renderFilter`. So a chart has a cloth, and layers with lists of crosses, strands and threads, and back stitches. How they fit together isn't described.

## Open questions and notes

None recorded yet.

## Sources

- Date: not found
- [FlossCross](https://flosscross.com/)
- [TrID: file types by ending](https://mark0.net/soft-trid-deflist-f.html), and [a copy of its definition](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/(fcjson)%20(text_json)%20FlossCross%20cross%20stitch%20pattern.yaml)
- [Crosstela: files it opens](https://crosstela.com/handbook/formats/)
