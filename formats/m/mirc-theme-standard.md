---
id: mirc-theme-standard
name: "mIRC Theme Standard (MTS)"
also_known_as: ["MTS"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["mts"]
mime_types: []
platforms: ["Windows"]
developers: ["Variant", "pai"]
first_released: "2001"
date_basis: "sourced: the change log in the text of the standard has version 0.91 on 3 August and version 1.0 on 17 August 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# mIRC Theme Standard (MTS)

A theme for the chat program mIRC: a text file with colours, fonts and the wording of messages, and beside it the background pictures it names. Scripts for mIRC load it.

## How to recognise it

A text file with a section `[mts]` and, in it, a line `MTSVersion`.

## Versions and variants

- The themes that were read name version 1.0. One of the scripts knows versions up to 1.3.
- A draft for version 2.0 uses XML. Only its list of contents was written.

## What opens it

| Program | What it does |
|---|---|
| [hMTSe](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/hMTSe/hmtse.mrc) (mIRC script) | loads themes |
| [MTS Loader](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/mtsloader171/mts.mrc) (mIRC script) | loads themes up to version 1.3 |
| [Kte](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/Kte/Kte-Readme.txt) (mIRC script) | loads themes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MTS 1.1, draft 8.2](http://web.archive.org/web/20041215155206/http://www.mircscripts.org:80/mts/MTS%201.1%20%28draft%208.2%29.txt), 24 September 2001: the text of the standard, with a sample theme and a change log
- [Page of the standard at mircscripts.org](http://web.archive.org/web/20041231004826/http://www.mircscripts.org/mts.php), 2004, with a shorter text for makers of themes and the drafts for versions 1.2 and 1.3 of May 2002
- [The help of MTS Loader](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/mtsloader171/contents.htm) comes with the script.
- [Draft for version 2.0](https://github.com/jpdillingham/MTS-2.0-Documentation/blob/f31f2007962f23cb0edeb52e6a9fa8e721bc62cc/index.html).

## Samples

- [The same repository](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/MTS10/DIGITAL/DIGITAL.MTS) has a folder with themes for version 1.0. They were read as text.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

One setting on each line: a name, a space and the value. A semicolon starts a comment.

| Name | What it is |
|---|---|
| `Name`, `Author`, `Version`, `Description` | about the theme |
| `Colors`, `RGBColors` | the colours of mIRC's parts, and the 16 colours themselves as red, green and blue |
| `FontDefault`, `FontChan`, `FontQuery` | font and size |
| `Script` | a script file that belongs to the theme |
| `Join`, `Part`, `TextChan`, `RAW.474` and many more | the wording of a message, with places such as `<nick>` and `<chan>` |
| `ImageStatus`, `ImageMirc`, `ImageChan`, `ImageQuery`, `ImageToolbar`, `ImageSwitchbar` | how to place a picture, and its file |
| `ImageButtons` | a file with the buttons of the toolbar |

A picture is placed by one of the words `center`, `fill`, `normal`, `stretch`, `photo` and `tile`. The themes in the repository use BMP, JPEG and PNG files.

Sections `[scheme1]`, `[scheme2]` and so on hold other colours for the same theme. They only list what differs from `[mts]`.

## Open questions and notes

- The names above come from the scripts and themes. They were not compared with the text of the standard, which was found later.

## Sources

- [hMTSe, script](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/hMTSe/hmtse.mrc)
- [MTS Loader, script](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/mtsloader171/mts.mrc)
- [Theme DIGITAL](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/MTS10/DIGITAL/DIGITAL.MTS)
- [Theme Pimped](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/MTS10/Pimped/pimped.mts)
- [The help of MTS Loader](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/mtsloader171/contents.htm)
- [Draft for version 2.0](https://github.com/jpdillingham/MTS-2.0-Documentation/blob/f31f2007962f23cb0edeb52e6a9fa8e721bc62cc/index.html)
- Developers and date: [MTS 1.1, draft 8.2](http://web.archive.org/web/20041215155206/http://www.mircscripts.org:80/mts/MTS%201.1%20%28draft%208.2%29.txt). Variant and pai signed nearly all changes in its log; the credits name twelve more people of mircscripts.org
