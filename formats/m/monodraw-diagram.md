---
id: monodraw-diagram
name: "Monodraw diagram"
also_known_as: ["monopic", "Monojson"]
kinds: ["vector", "text or character art"]
extensions: ["monopic", "monojson"]
mime_types: []
platforms: ["macOS"]
developers: ["Helftone"]
first_released: "2015"
date_basis: "the maker's blog: the public beta came out on 3 March 2015 and version 1 on 14 May 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation"]
---

# Monodraw diagram

Diagrams from Monodraw, a macOS editor for drawings that are made of plain text characters. There are two forms: the binary `.monopic` and, since version 1.7 of 2025, the plain text `.monojson`.

## How to recognise it

For `.monopic`, the first nine bytes are `FF 4D 4F 4E 4F 50 49 43 01`: the byte 0xFF, the letters `MONOPIC` and the byte 1. A gzip stream follows directly, so the next bytes are `1F 8B`.

## Versions and variants

| Program | Date | |
|---|---|---|
| 1.0 | 14 May 2015 | `.monopic`; a public beta had been out since 3 March 2015 |
| 1.3 | 7 January 2018 | the command line tool comes with the program |
| 1.7 | 28 April 2025 | adds `.monojson`. Files of both forms saved by this version can't be opened by older versions |

The last byte of the start mark may be a version number, but that is a guess.

## What opens it

| Program | What it does |
|---|---|
| [Monodraw](https://monodraw.helftone.com/) | the original program, for macOS. It exports text, PNG and SVG, and its command line tool also writes JSON |
| [monopic_tools](https://github.com/jonpalmisc/workbench/tree/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools) | small Python scripts that unpack and pack the gzip part, without reading the drawing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [decode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/decode.py) and [encode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/encode.py), scripts by a user of the program
- [Monodraw v1.7: Public Test](https://blog.helftone.com/monodraw-v1.7/), the maker on the two forms, April 2025
- [Changelog](https://updates.helftone.com/monodraw/monodraw-changelog-beta), by the maker

## Samples

- `.monopic`, drawings of a blog: [`feedback.monopic`](https://github.com/brandur/sorg/blob/083bad0d8b07c92d698a046196c85f155cb9b147/content/raws/postgres-standby/feedback.monopic) (1,188 bytes), [`core.monopic`](https://github.com/brandur/sorg/blob/083bad0d8b07c92d698a046196c85f155cb9b147/content/raws/mud/core.monopic) (1,247), [`cluster.monopic`](https://github.com/brandur/sorg/blob/083bad0d8b07c92d698a046196c85f155cb9b147/content/raws/psql-objects/cluster.monopic) (1,519)
- `.monojson`: [`api-second-wave.monojson`](https://github.com/brandur/sorg/blob/083bad0d8b07c92d698a046196c85f155cb9b147/content/raws/second-wave-api-first/api-second-wave.monojson) (81,799 bytes) from the same blog, [`module_diagram.monojson`](https://github.com/duncaneddy/brahe/blob/313b8ae29f23314a8686d4d5d89a76c6afa53ec1/docs/assets/module_diagram.monojson) (90,843) from the documentation of brahe

## Original software

- [Monodraw](https://monodraw.helftone.com/) by Helftone, for macOS. It costs money, and there is a free trial
- Older versions from the maker: [1.3](https://updates.helftone.com/monodraw/downloads/Monodraw-b102.dmg), [1.5](https://updates.helftone.com/monodraw/downloads/Monodraw-b107.dmg), [1.6](https://updates.helftone.com/monodraw/downloads/Monodraw-b109.dmg), [1.7](https://updates.helftone.com/monodraw/downloads/Monodraw-b115.dmg)

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | start mark `FF 4D 4F 4E 4F 50 49 43 01` |
| 9 | rest | gzip stream |

What the unpacked data looks like was not found in any source.

## Open questions and notes

- The start mark is given in the same way by the two scripts and by TrID; the gzip part rests on the scripts alone.
- Another tool, [mcp-monodraw](https://github.com/Caryyon/mcp-monodraw/blob/cd39dce956215790d6590c9564a91fc075d61468/src/index.ts), hands `.monopic` and also `.monojson` files to Monodraw's command line tool.
- The maker says of `.monojson` only that it is plain text, made for keeping drawings under version control, and that editing it by hand or a bad merge can spoil a file. The names of its fields were not found.
- [monodraw-mcp](https://codeberg.org/jasonfagan/monodraw-mcp) is another tool for both forms (not checked: the site refuses automated readers).
- The JSON written by the command line tool would be the easiest way to learn more about the drawing itself. Its structure isn't recorded here.
- Monodraw also has snippets, shapes of the user's own that can be used again. A list of file endings gives them the ending `.monosnippet`; the maker's changelog does not name one.

## Sources

- [Monodraw changelog](https://updates.helftone.com/monodraw/monodraw-changelog-beta)
- [Monodraw: Shipped](https://blog.helftone.com/monodraw-shipped/)
- [Monodraw Beta: Now Available](https://blog.helftone.com/monodraw-beta-available/)
- [Monodraw v1.7: Public Test](https://blog.helftone.com/monodraw-v1.7/)
- [Monodraw](https://monodraw.helftone.com/)
- [decode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/decode.py)
- [encode.py](https://github.com/jonpalmisc/workbench/blob/4335f665e2942578d96c2680bbc1a4ffdd1461a0/monopic_tools/encode.py)
