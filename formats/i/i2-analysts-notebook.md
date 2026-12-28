---
id: i2-analysts-notebook
name: "i2 Analyst's Notebook chart (ANB)"
also_known_as: ["Analyst's Notebook"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["anb", "anx"]
mime_types: []
platforms: ["Windows"]
developers: ["i2", "IBM", "Harris Computer"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: ["fmt/893"]
  wikidata: ["Q59694498"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "versions"]
---

# i2 Analyst's Notebook chart (ANB)

Charts of people, places and events and the links between them, used by police and other investigators.

## How to recognise it

An OLE compound file. Its `SummaryInformation` stream holds the text `Analyst's Notebook` in UTF-16.

## Versions and variants

| Ending | What it is |
|---|---|
| `.anb` | the chart as the program saves it; PRONOM has one entry and tells no versions apart |
| `.anx` | exchange file in XML, which Analyst's Notebook opens too |

## What opens it

| Program | What it does |
|---|---|
| Analyst's Notebook (closed) | the original program |
| i2 Chart Reader 8 (closed) | a free version that only reads, of May 2012 |
| [pyanx](https://github.com/pcbje/pyanx/tree/714b7a14ee02ba8c0d11cdaec46b6c5566f16711) (Python, open) | only writes `.anx` |
| [anx-creator](https://github.com/CAC-NAIAU/anx-creator/tree/c0dfd29ec9e942644f63cdf99502bfe9e6dde72a) (Python, open) | writes `.anx` and checks files it made |

## Documentation

- [PRONOM, fmt/893](https://pronom.nationalarchives.gov.uk/fmt/893)
- [Wikipedia, Analyst's Notebook](https://en.wikipedia.org/wiki/Analyst%27s_Notebook): on the owners

## Samples

None recorded yet.

## Original software

- [Demo of Analyst's Notebook, 32-bit](https://web.archive.org/web/20021005112130/http://www.i2.co.uk:80/downloads/andemo/32bit/andemo.exe), saved in 2002, for Windows
- [Demo of Analyst's Notebook, 16-bit](https://web.archive.org/web/20010715000555/http://www.i2.co.uk:80/downloads/andemo/16bit/andemo.exe), saved in 2001, for older versions of Windows
- [Demo of version 5, 16-bit](https://web.archive.org/web/20010714233009/http://www.i2.co.uk:80/downloads/andemo/16bit/v5demo.exe), saved in 2001

All are from the site of the maker, i2. The files are saved in the web archive; none was opened for this page.

## Related formats

None known.

## Technical specification

- No description of `.anb` was found.
- `.anx` files from anx-creator are XML in UTF-16, low byte first. They keep to a small part of the XML of version 7, which version 9 opens as well.

## Open questions and notes

- IBM bought i2 in 2011 and sold these programs to Harris Computer in January 2022.

## Sources

- Date: no source
- [PRONOM, fmt/893](https://pronom.nationalarchives.gov.uk/fmt/893)
- [Wikipedia, Analyst's Notebook](https://en.wikipedia.org/wiki/Analyst%27s_Notebook)
- [pyanx](https://github.com/pcbje/pyanx/tree/714b7a14ee02ba8c0d11cdaec46b6c5566f16711)
- [anx-creator](https://github.com/CAC-NAIAU/anx-creator/tree/c0dfd29ec9e942644f63cdf99502bfe9e6dde72a)
