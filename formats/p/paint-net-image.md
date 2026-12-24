---
id: paint-net-image
name: "Paint.NET image"
also_known_as: []
kinds: ["raster"]
extensions: ["pdn"]
mime_types: []
platforms: ["Windows"]
developers: ["Rick Brewster, dotPDN LLC"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Paint.NET image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["paintDotNetImage"]
opened_by: "open tool"
status: researched
needs: ["versions", "specification"]
---

# Paint.NET image

Paint.NET image (or PDN) is the native graphics file format of the Paint.NET image editor for Microsoft Windows.

## How to recognise it

Files begin with a signature: the ASCII characters "`PDN3`". The older version of the PDN format starts with the [Gzip](https://fileformats.archiveteam.org/wiki/Gzip) signature bytes, `0x1F 0x8B`.

Names other tools give it: `Paint.NET Image`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Original | in use by January 2005 | the program's document object, saved with .NET serialisation and packed with gzip | [Rick Brewster's blog](https://web.archive.org/web/20051230140736/http://blogs.msdn.com:80/rickbrew/archive/2005/01/18/355571.aspx) |
| `PDN3` | not found | a signature and an XML header in front of the serialised data | [pypdn source](https://github.com/addisonElliott/pypdn/blob/3481b08b3579daf8ab50ecbd03f14619b9c76c8c/pypdn/reader.py) |
| New format | planned for Paint.NET 6.0, 2028 | drops .NET serialisation; public documentation promised | [Paint.NET roadmap](https://paint.net/roadmap.html) |

Wikipedia gives 2027 for version 6.0; the roadmap is the program's own page.

## What opens it

| Program | What it does |
|---|---|
| pypdn | reads `PDN3` files only, with every layer, its opacity, visibility and blend mode; can flatten them; no writing. Python |
| Paint.NET | reads and writes; the program the format belongs to |
| dexvert (paintDotNetImage) | reads; an AI-written decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Lazpaint](http://wiki.freepascal.org/LazPaint)
- [IrfanView](https://www.irfanview.com/)

## Documentation

- [.NET Binary Format Data Structure](https://winprotocoldoc.blob.core.windows.net/productionwindowsarchives/MS-NRBF/%5bMS-NRBF%5d.pdf)
- [Source code for the Document class in C#](https://github.com/rivy/OpenPDN/blob/cca476b0df2a2f70996e6b9486ec45327631568c/src/Data/Document.cs)
- [Information on the first version of the PDN format](https://web.archive.org/web/20051230140736/http://blogs.msdn.com:80/rickbrew/archive/2005/01/18/355571.aspx)
- [vibe2png:paintDotNetImage/paint.NET_image_spec.txt](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/bin/vibe2png/paintDotNetImage/paint.NET_image_spec.txt)

### More links

- [Paint.NET](https://en.wikipedia.org/wiki/Paint.NET)

## Samples

- [dexvert samples: paintDotNetImage](https://sembiance.com/fileFormatSamples/image/paintDotNetImage/)

## Original software

- [Paint.NET](https://www.getpaint.net/), Windows, still developed

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format

A PDN file mainly consists of .NET serialized data, which reflects the `Document` class in Paint.NET's C# code. Because of this, parsing a PDN file requires either parsing the .NET binary format, or if you're in a .NET environment, simply including some of the Paint.NET .dll files in your project and letting .NET do the rest (although [Microsoft advises against it](https://docs.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-security-guide)).

There seems to be two versions of the PDN format; the older one simply compresses the .NET data through [Gzip](https://fileformats.archiveteam.org/wiki/Gzip). The current one features its own file format signature, the ASCII characters "`PDN3`", as well as some metadata (width, height, thumbnail) in [XML](https://fileformats.archiveteam.org/wiki/XML) format, prefixed with its length as a little-endian 24-bit integer. The .NET serialized data can still be compressed, but it's now optional, denoted by the `0x1F 0x8B` prefix for Gzip compression, or `0x00 0x01` for uncompressed.

Bitmap data is stored as BGRA, and can be optionally serialized separately from the .NET data if its respective layer declares that the bitmap data is deferred. If so, bitmap data shows up right after the .NET data, optionally Gzip compressed. Deferred data is ordered based on the layer ordering.

For each layer, [pypdn](https://github.com/addisonElliott/pypdn/blob/3481b08b35/pypdn/reader.py) reads a byte (0: packed with gzip, 1: plain) and the size of a piece when unpacked (4 bytes). Then the pieces follow, as many as are needed for the whole layer. Each has its number (4 bytes, from 0), its stored length (4 bytes) and its data. The pieces can be in any order; the last one can be shorter. These numbers have the high byte first, unlike the length of the XML header.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Paint.NET>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Paint.NET_image), CC0
- [dexvert: `src/format/image/paintDotNetImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/paintDotNetImage.js)
- [pypdn](https://github.com/addisonElliott/pypdn)
- [pypdn: `pypdn/reader.py`](https://github.com/addisonElliott/pypdn/blob/3481b08b3579daf8ab50ecbd03f14619b9c76c8c/pypdn/reader.py)
- <https://paint.net/roadmap.html>
