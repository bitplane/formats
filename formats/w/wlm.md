---
id: wlm
name: "WLM"
also_known_as: []
kinds: ["raster"]
extensions: ["wlm"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "WLM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["compW"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# WLM

WLM, also known as CompW format, is a raster image format compressed using [wavelets](https://fileformats.archiveteam.org/wiki/Wavelet_compression). It is associated with the CompW software from Paralelo Computação Ltda.

## How to recognise it

All WLM files begin with bytes `D3 23`.

Names other tools give it: `CompW bitmap`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | needs a closed or Windows-only part |
| nconvertWine (run by dexvert, wine) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (windows only, requires plugin)

## Documentation

### More links

- CompW website
  - [2000 archive](https://web.archive.org/web/20000620182803/<http://www.paralelo.com.br/main.htm)>
  - [2003 archive](https://web.archive.org/web/20030403015026/<http://www.paralelo.com.br/pt/solucoes/tecnologia/compw/index.htm)> (in Portuguese)

## Samples

- [dexvert samples: compW](https://sembiance.com/fileFormatSamples/image/compW/)

## Original software

- XnView with its plug-in, Konvertor; Windows; viewer; a third party's
- Where: no copy found by title on archive.org
- Best starting point available: only a viewer or converter

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- XnView credits "CompW, copyright 1998 Paralelo Computação Ltda"
- no copy of CompW itself is known
- XnView's closed plug-in (nconvert under Windows) gives comparison pictures

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WLM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WLM), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 94
- [dexvert: `src/format/image/compW.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/compW.js)
- data/p3/obtain/hits.json
- <https://xnview.com/wiki/index.php/XnView_User_Guide>
