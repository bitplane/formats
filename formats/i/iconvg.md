---
id: iconvg
name: "IconVG"
also_known_as: []
kinds: ["vector"]
extensions: ["ivg"]
mime_types: ["image/x-iconvg"]
platforms: []
developers: ["Google"]
first_released: "<=2021"
date_basis: "sourced"
registry_ids:
  just_solve: "IconVG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# IconVG

IconVG is a compact format for simple drawings such as icons and logos. It comes from Google.

## How to recognise it

Extension `.iconvg` or `.ivg`. Files begin with `8A 49 56 47` or `89 49 56 47`; the last three bytes are `IVG`.

## Versions and variants

Files of the first version begin with `89 49 56 47`, and those of the newer one with `8A 49 56 47`. The older form is obsolete (IconVG project).

## What opens it

| Program | What it does |
|---|---|
| [IconVG](https://github.com/google/iconvg) (C, Go) | the makers' library; reads the format |
| [the first Go package](https://pkg.go.dev/golang.org/x/exp/shiny/iconvg) | reads and writes the older form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IconVG specification](https://github.com/google/iconvg/blob/main/spec/iconvg-spec.md)

## Samples

None recorded yet.

## Original software

- [IconVG](https://github.com/google/iconvg), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

See the specification. It is a binary list of drawing commands, not text like SVG.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IconVG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IconVG), CC0
- <https://github.com/google/iconvg>
- [IconVG](https://github.com/google/iconvg)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IconVG vector graphics)
