---
id: windows-clipboard
name: "Windows clipboard"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["clp"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Windows clipboard"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["windowsClipboard"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Windows clipboard

The Windows clipboard holds data being temporarily copied/cut and pasted within programs running under the Microsoft [Windows](https://fileformats.archiveteam.org/wiki/Windows) operating system. There are various sub-formats of it to handle different sorts of text, graphical, and other data. While this is usually just held in memory, sometimes it may be saved in files with a .clp extension.

## How to recognise it

.clp files begin with a 2-byte signature. Known signatures:
- `0x50 0xc3` (Windows 3.1)
- `0x51 0xc3` (NT)
- `0x52 0xc3` ("BK")

Names other tools give it: `Windows Clipboard`, `deark: clp`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: device bitmaps and DIBs become pictures; metafiles are taken out as WMF files |
| XnView | named in its format list, depth unknown |
| irfanView (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

For .clp files:
- Clipboard Viewer / ClipBook Viewer - Included with Microsoft Windows prior to Vista.
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) - Can read graphical files.
- [IrfanView](https://www.irfanview.com/) - Can read graphical files.
- [deark](https://entropymine.com/deark/)

## Documentation

Documentation of the .clp file format is lacking, but [ReactOS](https://reactos.org/) is open source, and appears to support at least one version of the standard format (WriteClipboardFile() in [clipbrd/fileutils.c](https://github.com/reactos/reactos/blob/master/base/applications/clipbrd/fileutils.c)).

### More links

- [Standard Clipboard Formats](https://msdn.microsoft.com/en-us/library/windows/desktop/ff729168%28v=vs.85%29.aspx)
- [How can I get an image out of the clipboard without losing the alpha channel in .NET?](https://stackoverflow.com/questions/998655/how-can-i-get-an-image-out-of-the-clipboard-without-losing-the-alpha-channel-in)
- [How do I read a jpg or png from the windows clipboard in python and vice versa?](https://stackoverflow.com/questions/7045264/how-do-i-read-a-jpg-or-png-from-the-windows-clipboard-in-python-and-vice-versa)
- [Win32::Clipboard Perl module](http://search.cpan.org/~jdb/Win32-Clipboard-0.58/Clipboard.pm)

## Samples

- [PGACLP.ZIP](http://cd.textfiles.com/ccbwindows93/VIEWERS/PGACLP.ZIP)
- [dexvert samples: windowsClipboard](https://sembiance.com/fileFormatSamples/image/windowsClipboard/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Windows_2.0>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_clipboard), CC0
- [deark: `modules/clp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/clp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 477
- [dexvert: `src/format/image/windowsClipboard.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/windowsClipboard.js)
