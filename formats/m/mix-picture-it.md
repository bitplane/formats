---
id: mix-picture-it
name: "MIX (Picture It!)"
also_known_as: []
kinds: ["raster"]
extensions: ["mix"]
mime_types: ["image/vnd.mix"]
platforms: []
developers: ["Microsoft"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "MIX (Picture It!)"
  pronom: ["fmt/936"]
  wikidata: []
  loc: []
  dexvert: ["pictureIt"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# MIX (Picture It!)

MIX is the native image format of Microsoft's Picture It! photo editing software.

It is based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. It is related to [PhotoDraw's MIX format](../m/mix-photodraw.md), but is not identical to it. It is also a variation of the [FlashPix](https://fileformats.archiveteam.org/wiki/FlashPix) format. Software was rebranded as Microsoft Digital Image in 2003 and had switched to using PNG Plus as the native format.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Picture It! Image File | 1 | [fmt/936](https://pronom.nationalarchives.gov.uk/fmt/936) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark | preview only |
| XnView | preview only: shows only the small preview, by the wiki and an XnView forum post |
| photoDraw (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) (thumbnail only)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) can display the thumbnail image inside a .mix file
- [Microsoft Digital Image Starter 2006](https://web.archive.org/web/20100222220057/<http://download.microsoft.com/download/7/c/1/7c156099-eb1e-4046-9c38-b5eef806f0bc/DigitalImageStarter06.exe)>

## Documentation

### More links

- [Microsoft Picture It!](https://en.wikipedia.org/wiki/Microsoft_Picture_It%21)

## Samples

- Random MIX files found on the web: <http://northstarcadillac.org/Copy_caddie_website/past_events/03_msra/03_msra/>, <http://www.flynnpc.com/images/>
- [Sample MIX files](https://archive.org/details/microsoft_graphics_studio_-_picture_it_99)
- [dexvert samples: pictureIt](https://sembiance.com/fileFormatSamples/image/pictureIt/)

## Original software

- Microsoft Digital Image Starter 2006, PhotoDraw 2000; Windows 32-bit; full program, free; the format owner's own
- Where: Microsoft Digital Image Starter 2006, free from Microsoft and archived; the archive link is on the wiki page
- Best starting point available: only a viewer or converter
- Remark: whether either still writes this older form was not checked

## Related formats

- MIX (PhotoDraw), FlashPix
- Compression: compound document, a variation of FlashPix

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format Information

Four versions of MIX formats exist.
They can be distinguished by the header inside the CompObj file within the OLE container.

```
Version 1 samples:
Picture It! Picture'{56616800-C154-11CE-8553-00AA00A1F95B}
Microsoft Picture It! Picture'{56616800-C154-11CE-8553-00AA00A1F95B}
Microsoft Picture It! version 1 Picture'{56616800-C154-11CE-8553-00AA00A1F95B}
Picture It! Collage'{56616800-C154-11CE-8553-00AA00A1F95B}

Version 2 samples:
Microsoft Picture It! version 2 Picture'{2D722850-8C4B-11D0-A96F-00A0C905410D}

Version 3 samples:
Microsoft Picture It! version 3 Picture'{18B8D020-B4FD-11D0-A97E-00A0C905410D}

Version 4 samples:
Microsoft Picture It! version 4 Picture'{18B8D020-B4FD-11D0-A97E-00A0C905410D}
```

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIX_(Picture_It!)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIX_(Picture_It!)), CC0
- [deark: `formats.txt`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt): cfb module only extracts thumbnails and embedded images
- [dexvert: `src/format/image/pictureIt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pictureIt.js)
