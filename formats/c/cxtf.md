---
id: cxtf
name: "Coordinates Exchange Text-Format (CXTF, CXzip)"
also_known_as: ["CXTF", "CXzip"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["cxtf", "cxzip"]
mime_types: ["application/vnd.cxtf", "application/vnd.cxzip"]
platforms: ["Windows"]
developers: ["Stefan Gies"]
first_released: ">=1992"
date_basis: "sourced limit: [the makers' site](https://heightmap.org/), developed from 1992 on, first as a binary format; media type registered on 9 July 2026"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "original software", "second reader"]
---

# Coordinates Exchange Text-Format (CXTF, CXzip)

A text format for maps and other drawings in 2D or 3D, with colours, layers and groups. Each line holds one command.

## How to recognise it

The first line that is not a comment has the mark `CXTF`. Older files have `CX10` or `CX20`. A `.cxzip` file is a ZIP file.

## Versions and variants

- CH5: the binary format that came before.
- `CX10`, `CX20`: older marks.
- `CXTF`: now.

## What opens it

| Program | What it does |
|---|---|
| CX Editor (Windows) | the original program |
| cxtf-renderer.js | shows a drawing in a web page |

## Documentation

- [CXTF reference](https://heightmap.org/): by the author
- [Grammar](https://heightmap.org/docs/CXTF.abnf) in ABNF
- [Registration at IANA](https://www.iana.org/assignments/media-types/application/vnd.cxtf)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "CX editor". The maker's site, heightmap.org, has the grammar, documentation and a [script that draws the maps](https://heightmap.org/docs/cxtf-renderer.js), but no download of the editor was seen.

## Related formats

None known.

## Technical specification

- UTF-8. A command mostly has one or two characters, and its values follow with spaces between.
- `~` starts a comment. `|` stands for a new line. `\` at the end joins the next line.
- Special characters in names are written as `$` and two hexadecimal digits.
- Colours are blue, green, red and, if wanted, alpha.
- `.cxzip` holds the drawing under the name `__main.cxtf`, with the files that it uses.
- `$ 2` and `$ 3` tell whether points have two or three numbers.

## Open questions and notes

None recorded yet.

## Sources

- [CXTF reference](https://heightmap.org/)
- [Grammar](https://heightmap.org/docs/CXTF.abnf)
- [Registration at IANA](https://www.iana.org/assignments/media-types/application/vnd.cxtf)
