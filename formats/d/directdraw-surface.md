---
id: directdraw-surface
name: "DirectDraw Surface"
also_known_as: []
kinds: ["texture"]
extensions: ["dds"]
mime_types: []
platforms: []
developers: ["Microsoft"]
first_released: "~1999"
date_basis: "sourced"
registry_ids:
  just_solve: "DirectDraw Surface"
  pronom: ["fmt/1040"]
  wikidata: []
  loc: []
  dexvert: ["dds", "ddsMIPChain", "dxtMipmap"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# DirectDraw Surface

DirectDraw Surface (DDS) is an image file format developed by Microsoft. It is associated with DirectX and related APIs. Some video game graphics use this format. Images may be uncompressed, or use one of several compression algorithms.

## How to recognise it

DDS files begin with ASCII characters "`DDS `" (hex `44 44 53 20`).

Names other tools give it: `DirectX DirectDraw Surface`, `Microsoft DirectDraw Surface`, `DirectDraw Surface`, `image/x-dds`, `piped dds sequence (dds_pipe)`, `image:DirectDraw.DdsFormat`, `image/vnd.ms-dds`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| DirectDraw Surface | not given | [fmt/1040](https://pronom.nationalarchives.gov.uk/fmt/1040) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads, with conditions |
| image-extras | reads |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| gameextractor | separate converter |
| GIMP | separate converter |
| GARbro | separate converter |
| ImageMagick (via dexvert) | separate converter |
| iconvert | separate converter |
| XnView | named in its format list, depth unknown |
| paintDotNet (run by dexvert, win7) | another old program |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (read support starting with v6.3.9-2; write support starting with v6.8.6-10)
- [DDS Plugin for GIMP](http://code.google.com/p/gimp-dds/)
- [NVIDIA DDS Utilities](https://developer.nvidia.com/content/dds-utilities-83111271645)
- [Paint.NET](http://www.getpaint.net/)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- Microsoft's [Reference for DDS](http://msdn.microsoft.com/en-us/library/windows/desktop/bb943992%28v=vs.85%29.aspx)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/DirectDraw_Surface)
- [Microsoft's DDS page](http://msdn.microsoft.com/en-us/library/windows/desktop/bb943990%28v=vs.85%29.aspx)

## Samples

- [tombexcavator samples](http://code.google.com/p/tombexcavator/source/browse/#svn%2Ftrunk%2Fdata%2FDDS)
- [dexvert samples: dds](https://sembiance.com/fileFormatSamples/image/dds/)
- [dexvert samples: ddsMIPChain](https://sembiance.com/fileFormatSamples/image/ddsMIPChain/)
- [dexvert samples: dxtMipmap](https://sembiance.com/fileFormatSamples/image/dxtMipmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- ImageMagick's table covers DXT1, DXT3, DXT5, BC5, BC7 and plain pixels

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DirectDraw_Surface>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DirectDraw_Surface), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers) ffmpeg decoder/demuxer list
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/ddsMIPChain.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ddsMIPChain.js)
- [dexvert: `src/format/image/dds.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dds.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 119
- [im: `coders/dds.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dds.c)
