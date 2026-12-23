---
id: ascii-art
name: "ASCII Art"
also_known_as: []
kinds: ["text or character art"]
extensions: ["txt", "asc", "ascii"]
mime_types: ["text/plain", "text/x-ascii-art", "image/ascii-art", "text/vnd.ascii-art"]
platforms: []
developers: []
first_released: "~1963"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ASCII Art"
  pronom: []
  wikidata: ["Q27979156"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ASCII Art

ASCII Art is art that is created entirely with text characters. In its purest form, it is created entirely with the printable characters of the [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) character set (along with line breaks, which depending on the system may use carriage returns and/or linefeeds), but the term has sometimes been used more loosely to refer to other character art which might make use of "extended" character sets or added control or escape codes. When [ANSI escape code](https://fileformats.archiveteam.org/wiki/ANSI_escape_code)s are used, that is known as [ANSI Art](../a/ansi-art.md).

Predecessors existed even before ASCII was first defined in 1963; people were using typewriters to create art as early as the 1800s, and teletypes in the 1920s were also used for artwork. When computers began to appear, it became a common recreation to come up with pictures or cartoons printed entirely in text characters (such as the Snoopy picture ubiquitously found on the walls of computer centers). The BBS world of the 1970s through 1990s also used a lot of text art, though it often used platform-specific character sets which included things like line-drawing characters, so it wasn't strictly ASCII art. The rise of fully-graphical computers has reduced the frequency of ASCII art use, but it still turns up from time to time.

Pure ASCII art uses only printable characters, but there have also been instances of control characters being used to do special effects for artistic purposes on terminals (screen and printing) that supported particular functions such as overstrike and animation effects using backspaces or carriage returns without linefeeds. These don't work consistently on all systems, however.

In general, ASCII art (and its variants for other character encodings) is done using fixed-width typewriter-style characters, expected to be viewed in a font such as Courier in which every character is the same width and hence everything lines up properly. When viewed in a variable-width font (such as most computer fonts are these days), the picture is likely to be messed up in appearance.

## How to recognise it

There is no signature. The files are ordinary text.

## Versions and variants

There are no versions. It is a way of drawing and not a file format.

## What opens it

| Program | What it does |
|---|---|
| netpbm asciitopgm | decodes the picture: turns text made as a grey picture back into one; for line art or signatures it makes no sense |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: `asciitopgm`](https://netpbm.sourceforge.net/doc/asciitopgm.html), on pictures made of darker and lighter letters

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ANSI Art](../a/ansi-art.md): adds colours and movement of the cursor
- [Ascii-Art Editor](../a/ascii-art-editor.md): text pictures in the Atari's character set

## Technical specification

Plain text, to be shown in a font where every character has the same width. Line ends differ between systems.

## Open questions and notes

- Netpbm's `asciitopgm` turns the letters into greys: a full letter such as M is dark, a full stop is light and a space is white.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ASCII_Art), CC0
- [Netpbm: `asciitopgm`](https://netpbm.sourceforge.net/doc/asciitopgm.html)
