---
id: paint-net-image
name: "Paint.NET image"
also_known_as: []
kinds: ["raster"]
extensions: ["pdn"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Paint.NET image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["paintDotNetImage"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Paint.NET image

Paint.NET image (or PDN) is the native graphics file format of the Paint.NET image editor for Microsoft Windows.

## How to recognise it

Files begin with a signature: the ASCII characters "`PDN3`". The older version of the PDN format starts with the [Gzip](https://fileformats.archiveteam.org/wiki/Gzip) signature bytes, `0x1F 0x8B`.

Names other tools give it: `Paint.NET Image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| pypdn | decodes the picture: Python package that reads the layers; written by a person, so the AI-written decoder is no longer the only one |
| paintDotNet (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Paint.NET official site](http://www.getpaint.net/) (which, confusingly enough, isn't actually at paint.net itself, which belongs to an actual paint company!)
- [Lazpaint](http://wiki.freepascal.org/LazPaint)
- [IrfanView](https://www.irfanview.com/)
- [vibe2png:paintDotNetImage](https://github.com/Sembiance/dexvert/tree/main/bin/vibe2png/paintDotNetImage)

## Documentation

- [.NET Binary Format Data Structure](https://winprotocoldoc.blob.core.windows.net/productionwindowsarchives/MS-NRBF/%5bMS-NRBF%5d.pdf)
- [Source code for the Document class in C#](https://github.com/rivy/OpenPDN/blob/cca476b0df2a2f70996e6b9486ec45327631568c/src/Data/Document.cs)
- [Information on the first version of the PDN format](https://web.archive.org/web/20051230140736/<http://blogs.msdn.com:80/rickbrew/archive/2005/01/18/355571.aspx)>
- [vibe2png:paintDotNetImage/paint.NET_image_spec.txt](https://github.com/Sembiance/dexvert/blob/main/bin/vibe2png/paintDotNetImage/paint.NET_image_spec.txt)

### More links

- [Paint.NET](https://en.wikipedia.org/wiki/Paint.NET)

## Samples

- [dexvert samples: paintDotNetImage](https://sembiance.com/fileFormatSamples/image/paintDotNetImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

A PDN file mainly consists of .NET serialized data, which reflects the `Document` class in Paint.NET's C# code. Because of this, parsing a PDN file requires either parsing the .NET binary format, or if you're in a .NET environment, simply including some of the Paint.NET .dll files in your project and letting .NET do the rest (although [Microsoft advises against it](https://docs.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-security-guide)).

There seems to be two versions of the PDN format; the older one simply compresses the .NET data through [Gzip](https://fileformats.archiveteam.org/wiki/Gzip). The current one features its own file format signature, the ASCII characters "`PDN3`", as well as some metadata (width, height, thumbnail) in [XML](https://fileformats.archiveteam.org/wiki/XML) format, prefixed with its length as a little-endian 24-bit integer. The .NET serialized data can still be compressed, but it's now optional, denoted by the `0x1F 0x8B` prefix for Gzip compression, or `0x00 0x01` for uncompressed.

Bitmap data is stored as BGRA, and can be optionally serialized separately from the .NET data if its respective layer declares that the bitmap data is deferred. If so, bitmap data shows up right after the .NET data, optionally Gzip compressed. Deferred data is ordered based on the layer ordering.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Paint.NET>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Paint.NET_image), CC0
- [dexvert: `src/format/image/paintDotNetImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/paintDotNetImage.js)
- `sources/p3/misc/pypdn2.md` (survey file; public link needed) (github.com/addisonElliott/pypdn)
