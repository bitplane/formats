---
id: icns
name: "ICNS"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icns"]
mime_types: []
platforms: ["Classic Mac OS", "macOS"]
developers: ["Apple Inc."]
first_released: "<=1998"
date_basis: "sourced limit: it came with Mac OS 8.5, released in October 1998"
registry_ids:
  just_solve: "ICNS"
  pronom: ["fmt/1185"]
  wikidata: []
  loc: []
  dexvert: ["icns"]
opened_by: "library"
status: researched
needs: ["date"]
---

# ICNS

ICNS (often written in lowercase as icns) is the native icon format of Mac OS and OS X.

It goes by many other names, including Apple Icon, Macintosh Icon, Mac OS Icon, Macintosh OS X Icon, Mac OS X Icon Resource, Mac OS icns Resource, and IconFamily Resource.

There are usually multiple images in a file. Supported image sizes are 16×12, and 16, 32, 48, 128, 256, 512, and 1024 pixels square.

## How to recognise it

Files begin with ASCII characters "`icns`".

Names other tools give it: `Mac OS X icon`, `Apple Icon Image Format`, `image/x-icns`, `deark: icns`, `Mac OS Icon :icns:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Apple Icon Image Format | not given | [fmt/1185](https://pronom.nationalarchives.gov.uk/fmt/1185) |

| Version | Date | What changed | Source |
|---|---|---|---|
| Mac OS 8.5 | October 1998 | 16, 32 and 48 pixels, up to full colour | [Wikipedia: Apple Icon Image format](https://en.wikipedia.org/wiki/Apple_Icon_Image_format) |
| Mac OS X 10.0 | | 128 pixels | [Wikipedia: Apple Icon Image format](https://en.wikipedia.org/wiki/Apple_Icon_Image_format) |
| Mac OS X 10.5 | | 256 and 512 pixels, as JPEG 2000 or PNG | [Wikipedia: Apple Icon Image format](https://en.wikipedia.org/wiki/Apple_Icon_Image_format) |
| Mac OS X 10.7 | | 1,024 pixels | [Wikipedia: Apple Icon Image format](https://en.wikipedia.org/wiki/Apple_Icon_Image_format) |
| Mac OS X 10.8 | | double sizes for sharper screens | [Wikipedia: Apple Icon Image format](https://en.wikipedia.org/wiki/Apple_Icon_Image_format) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| image-extras | reads |
| deark | decodes the picture |
| iio2png | decodes the picture |
| abydosconvert | decodes the picture |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [libicns](http://icns.sourceforge.net/)
  - icns2png
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Apple_Icon_Image_format)
- [Icon Services in applications](https://preserve.mactech.com/articles/mactech/Vol.15/15.05/IconServicesInApps/index.html), MacTech, 1999

## Samples

- <http://www.team-5.org/_assets/images/simpleicons/ICNS/>
- <http://www.prayingpelicanmissions.org/img/flags/flat/icns/>
- <http://www.caritasfreetown.org:81/images/open_icon_library-full/icons/icns/>
- [dexvert samples: icns](https://sembiance.com/fileFormatSamples/image/icns/)

## Original software

None recorded yet.

## Related formats

[Macintosh resource file‎](https://fileformats.archiveteam.org/wiki/Macintosh_resource_file%E2%80%8E)s often contain icons with the same IDs and formats as certain ICNS segments. Also, Macintosh resource file‎s can contain encapsulated ICNS files, with resource type "`icns`".

Some ICNS files contain icons in the form of embedded [PNG](../p/png.md) or [JP2](../j/jp2.md) files.

## Technical specification

Big-endian. `icns`, the length of the file, and then the icons. Each icon has a 4-letter type, its length and its data. The type tells the size and the kind of picture: bitmap, PNG or JPEG 2000 (Wikipedia).

## Open questions and notes

- image-extras refuses the JPEG 2000 icons unless the program supplies a decoder

## Sources

- Date, as a limit: [Icon Services in applications](https://preserve.mactech.com/articles/mactech/Vol.15/15.05/IconServicesInApps/index.html), MacTech, volume 15, 1999, no. 5, which ties it to Mac OS 8.5, and [Wikipedia: Mac OS 8](https://en.wikipedia.org/wiki/Mac_OS_8) for the release of that system
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICNS), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 334
- [dexvert: `src/format/image/icns.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/icns.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 262
- [image-extras: `src/icns.rs`](https://github.com/image-rs/image-extras/blob/5bd13ba53dc17e0e24af991cca849161427f863a/src/icns.rs)
- [Wikipedia: Apple Icon Image format](https://en.wikipedia.org/wiki/Apple_Icon_Image_format)
