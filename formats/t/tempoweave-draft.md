---
id: tempoweave-draft
name: "TempoWeave draft (TWA)"
also_known_as: []
kinds: ["vector"]
extensions: ["twa"]
mime_types: []
platforms: ["Windows", "Macintosh", "Linux"]
developers: ["LoftyFiber"]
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
needs: ["date", "specification"]
---

# TempoWeave draft (TWA)

A weaving draft of LoftyFiber's program TempoWeave. It is a ZIP file with a [WIF](../w/weaving-information-file.md) text inside, and perhaps with more.

## How to recognise it

A ZIP file with an entry `twamain.waf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TempoWeave Studio](https://www.tempoweave.com/) | its own file; reads and writes WIF as well |
| [dtx_to_wif](https://github.com/r-owen/dtx_to_wif) (Python, MIT) | reads the WIF inside |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dtx_to_wif: `twa_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/twa_reader.py)

dtx_to_wif's author says that TempoWeave has made its description of the file public. Two searches, and a search through LoftyFiber's help site, didn't find it.

## Samples

- [dtx_to_wif, `basic_twa`](https://github.com/r-owen/dtx_to_wif/tree/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/test_data/basic_twa) has 7, each with a WIF of the same draft

## Original software

- [TempoWeave Studio](https://www.tempoweave.com/info), sold by its maker

## Related formats

- [WIF](../w/weaving-information-file.md) gives the layout of the text inside
- [Fiberworks DTX](../f/fiberworks-dtx.md), [WeavePoint WPO](../w/weavepoint-draft.md) and [ProWeave WRK](../p/proweave-draft.md) are drafts of other programs

## Technical specification

The entry `twamain.waf` is a WIF text in UTF-8. That is all dtx_to_wif reads.

## Open questions and notes

- LoftyFiber says that `.twa` holds things that only TempoWeave has. Whether they are in private sections of the WIF or in other entries of the ZIP isn't known.

## Sources

- Date: not found.
- [dtx_to_wif: `twa_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/twa_reader.py)
- [dtx_to_wif: documentation](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/docs/index.md)
- [TempoWeave: questions and answers](https://www.tempoweave.com/info)
