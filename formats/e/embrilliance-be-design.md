---
id: embrilliance-be-design
name: "Embrilliance BE design"
also_known_as: ["BE"]
kinds: ["vector"]
extensions: ["be"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["BriTon Leap"]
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
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Embrilliance BE design

The working file of the Embrilliance embroidery programs. It holds one design page with all its designs and objects, so that they can still be changed. Machines can't read it: the stitches are saved from it in a machine format.

## How to recognise it

Only the ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Embrilliance](https://embrilliance.com/express) | reads and writes. The free Express mode opens the files and saves machine formats from them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Embrilliance: BE files and Express](https://embrilliance.com/faq-how-do-i-use-be-embroidery-files-and-embrilliance-express)
- [Embrilliance help: files](https://embrilliance.com/Help/Platform%20Mac%201170/files.htm): what a page file holds
- [pyembroidery issue 150](https://github.com/EmbroidePy/pyembroidery/issues/150) (2022): a look at the sister format BX

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- [Embrilliance Express](https://embrilliance.com/express), free from the maker, for Windows and Mac.

## Related formats

- [Embrilliance BX](../e/embrilliance-bx-font.md): Embrilliance's file for installing things in the program, mostly fonts.
- `.bf` and `.lf`: its licensed files, such as fonts.

## Technical specification

No description of the layout was found. The writer of pyembroidery expects BE to be coded in the same general way as BX, but hadn't worked out either. In BX the writer saw a readable header with the letters and the copyright, a thin table, something like a picture, a long part that looks packed or encrypted, and a table with entries named `Grp`. No zlib or gzip data was found in it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Embrilliance: BE files and Express](https://embrilliance.com/faq-how-do-i-use-be-embroidery-files-and-embrilliance-express)
- [Embrilliance help: files](https://embrilliance.com/Help/Platform%20Mac%201170/files.htm)
- [pyembroidery issue 150](https://github.com/EmbroidePy/pyembroidery/issues/150)
