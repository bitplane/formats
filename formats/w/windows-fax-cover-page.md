---
id: windows-fax-cover-page
name: "Windows Fax cover page (CPE)"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["cpe", "cov"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1995"
date_basis: "estimate, with a sourced limit of >=1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["windowsFAXCover"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "reverse engineering"]
---

# Windows Fax cover page (CPE)

Cover pages for faxes, made with the Fax Cover Page Editor that came with Windows. A page holds text, lines and pictures, with places for names and numbers that are filled in when the fax is sent.

## How to recognise it

Files start with the text `FAXCOVER-VER` and three digits.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 003 and 004 (`.cpe`) | not found | A list of drawn objects | [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/windowsFAXCover) |
| 005 (`.cov`) | not found | Holds the page as an [EMF](../e/enhanced-metafile.md) drawing | as above |

## What opens it

| Program | What it does |
|---|---|
| Fax Cover Page Editor | the original program |
| dexvert (`vibe2png`) | an AI-written decoder for all three versions; does not say how well it was tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dexvert: notes on the format](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/windowsFAXCover/windowsFAXCover.txt), written by AI

## Samples

- [dexvert samples: windowsFAXCover](https://sembiance.com/fileFormatSamples/image/windowsFAXCover/)

## Original software

- The Fax Cover Page Editor came with Windows. The fax server of Windows Server 2008 has four finished pages, `Confident.cov`, `Fyi.cov`, `Generic.cov` and `Urgent.cov`, says [Microsoft](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc772493%28v=ws.10%29)

## Related formats

- [EMF](../e/enhanced-metafile.md): the drawing inside newer files
- [WinFax Cover Page](../w/winfax-cover-page.md): the same idea in another program

## Technical specification

The only description found was written by AI, so check it against real files. By its account, version 005 has a header of 36 bytes with the size of the page in hundredths of an inch, and a complete EMF drawing after it. Versions 003 and 004 have a header of 30 or 32 bytes and then the objects, stored the way Microsoft's MFC library does.

## Open questions and notes

- The date is a limit, the year of Windows 95.

## Sources

- Date: <https://en.wikipedia.org/wiki/Windows_95>
- [dexvert: `bin/vibe2png/windowsFAXCover/windowsFAXCover.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/windowsFAXCover/windowsFAXCover.txt)
- [Microsoft: Managing Cover Pages](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc772493%28v=ws.10%29)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
