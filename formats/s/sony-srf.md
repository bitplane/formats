---
id: sony-srf
name: "Sony SRF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["srf"]
mime_types: []
platforms: []
developers: []
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification", "samples"]
---

# Sony SRF

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Sony_Cyber-shot_DSC-F828>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- raw-pillow-opener no longer counts: Pillow's own page says it needs a rawpy version that cannot be installed on supported Python versions

## Sources

- Date: <https://en.wikipedia.org/wiki/Sony_Cyber-shot_DSC-F828>
- [libraw](https://github.com/LibRaw/LibRaw)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 417
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
