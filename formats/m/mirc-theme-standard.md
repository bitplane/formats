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

A text file with the ending `.mts`. The line `[mts]` stands before all settings, and the lines `Name` and `MTSVersion` must be there.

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

This follows the text of the standard. There is one setting on each line: a name, a space and the value. Capital and small letters in the names are the same. A line that starts with a semicolon is a comment. Files that belong to the theme lie in the same folder.

| Name | What it is |
|---|---|
| `Name`, `Author`, `Email`, `Website`, `Description`, `Version` | about the theme |
| `MTSVersion` | the version of the standard, as `n.nn` |
| `Colors` | the colours of mIRC's parts: 26 numbers with commas, in the order of `mirc.ini` |
| `RGBColors` | the 16 colours themselves: 16 groups with spaces between them, each red, green and blue with commas |
| `BaseColors` | four colour numbers for the theme's own texts, used there as `<c1>` to `<c4>` |
| `CLineOP`, `CLineVoice`, `CLineMe` and others | the colour of a name in the list of users, by the user's rank |
| `CLineCharOP` and others | colour number and sign to put before the name, such as `11@` |
| `FontDefault`, `FontChan`, `FontQuery` | font, comma, size; `,B` after it for bold |
| `Prefix`, `ParenText` | a text for `<pre>`, and how to put a message in brackets |
| `Timestamp`, `TimestampFormat` | `ON` or `OFF`, and how the time is written |
| `Script` | a script file that belongs to the theme |
| `Join`, `Part`, `TextChan`, `RAW.474` and many more | the wording of a message, with places such as `<nick>` and `<chan>`; or `!Script` and a line of code for mIRC |
| `SndJoin`, `SndNotice` and others | a sound file for an event |
| `Scheme1`, `Scheme2` and so on | the names of the colour schemes |
| `ImageStatus`, `ImageMirc`, `ImageChan`, `ImageQuery`, `ImageToolbar`, `ImageSwitchbar` | how to place a picture, a space, and its file |
| `ImageButtons` | a file with the buttons of the toolbar, without a word for the place |

A picture is placed by one of the words `center`, `fill`, `normal`, `stretch`, `photo` and `tile`. The themes in the repository use BMP, JPEG and PNG files.

Sections `[scheme1]`, `[scheme2]` and so on hold other colours for the same theme. They only list what differs from `[mts]`.

## Open questions and notes

- The names were first taken from the scripts and themes. All of them stand in the text of the standard, draft 8.2 of version 1.1.

## Sources

- [hMTSe, script](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/hMTSe/hmtse.mrc)
- [MTS Loader, script](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/mtsloader171/mts.mrc)
- [Theme DIGITAL](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/MTS10/DIGITAL/DIGITAL.MTS)
- [Theme Pimped](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/MTS10/Pimped/pimped.mts)
- [The help of MTS Loader](https://github.com/mIRC-Scripters/MTS-Themes/blob/3c2e5ff1dab2159f10ac1a4d64bef5b3ded63f22/Engines/mtsloader171/contents.htm)
- [Draft for version 2.0](https://github.com/jpdillingham/MTS-2.0-Documentation/blob/f31f2007962f23cb0edeb52e6a9fa8e721bc62cc/index.html)
- Developers and date: [MTS 1.1, draft 8.2](http://web.archive.org/web/20041215155206/http://www.mircscripts.org:80/mts/MTS%201.1%20%28draft%208.2%29.txt). Variant and pai signed nearly all changes in its log; the credits name twelve more people of mircscripts.org
