---
id: ico
name: "ICO"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ico"]
mime_types: ["image/vnd.microsoft.icon", "image/x-icon"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1990"
date_basis: "sourced limit: Microsoft's reference for Windows 3.0 describes it"
registry_ids:
  just_solve: "ICO"
  pronom: ["x-fmt/418"]
  wikidata: []
  loc: []
  dexvert: ["ico"]
opened_by: "library"
status: researched
needs: ["date"]
---

# ICO

ICO is a Microsoft Windows icon format.

ICO files can have multiple icon images of different sizes and color types in the same file, so that programs displaying them can pick the best image for a particular use.

## How to recognise it

Files begin with bytes `00 00 01 00`.

Note that this byte sequence is not very discriminating. Other formats that can begin this way include [Macintosh resource file](https://fileformats.archiveteam.org/wiki/Macintosh_resource_file) and [JBIG](../j/jbig.md).

Names other tools give it: `MS Windows icon resource`, `Icon File Format`, `image/vnd.microsoft.icon`, `Microsoft Windows ICO (ico)`, `deark: ico (Windows Icon)`, `deark: win1ico`, `ICO :ico:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Icon file format | not given | [x-fmt/418](https://pronom.nationalarchives.gov.uk/x-fmt/418) |

| Version | Date | What changed | Source |
|---|---|---|---|
| Windows 1.0 | | one black-and-white picture, without a list | [Wikipedia: ICO (file format)](https://en.wikipedia.org/wiki/ICO_%28file_format%29) |
| Windows 3.0 | 1990 | several pictures in one file, with a list | [Wikipedia: ICO (file format)](https://en.wikipedia.org/wiki/ICO_%28file_format%29) |
| Windows 95 | | sizes up to 256 pixels, 32 bits per pixel | [Wikipedia: ICO (file format)](https://en.wikipedia.org/wiki/ICO_%28file_format%29) |
| Windows Vista | | PNG pictures | [Wikipedia: ICO (file format)](https://en.wikipedia.org/wiki/ICO_%28file_format%29) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| deark | decodes the picture |
| netpbm winicontopam | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| iconvert | separate converter |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| tkimgConvert | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Many image viewers and web browsers support ICO format.
- [icoutils](http://www.nongnu.org/icoutils/) (icotool)
- [deark](https://entropymine.com/deark/)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)

## Documentation

- [Wikipedia](https://en.wikipedia.org/wiki/ICO_(file_format))
- [Windows Programmer's Reference](https://archive.org/details/bitsavers_microsoftwgrammersReference1990_37374895) for Windows 3.0, Microsoft, 1990: section 9.2 describes the files with several pictures

## Samples

- <http://cd.textfiles.com/ccbwindows93/ICONS/>
- [dexvert samples: ico](https://sembiance.com/fileFormatSamples/image/ico/)

## Original software

- [Windows 3.0 Software Development Kit](https://archive.org/details/windows-3-0-sdk), 1990, ten disks. By its description three of them have read errors. It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md)
- [CUR](../c/cur.md)
- [Favicon](https://fileformats.archiveteam.org/wiki/Favicon)
- [OS/2 Icon](../o/os-2-icon.md)
- [Windows 1.0 Icon](../w/windows-1-0-icon.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format

An ICO file begins with a 6-byte header, followed one or more 16-byte directory entries (one for each image). Each entry contains information about the image's size, color format, and location in the file.

The rest of the file contains the actual images, which usually use a variant of [BMP](../b/bmp.md) format (without the file header, and with a transparency mask). Alternatively, they may use [PNG](../p/png.md) format.

ICO format is very similar to [CUR](../c/cur.md) (cursor) format.

### Changing default icons for Windows file types

Versions of Windows up through XP had a nice and simple means of changing default icons for file types through the properties tab you can pull up for any file/folder. However, Microsoft in its infinite wisdom (or wisdumb?) decided to change that starting in Vista, removing the option and making the changing of icons something that practically requires a PhD in computer science. (Changing icons for folders is still a simple option, but not for files.) If you want to try it, here's how:

- Run Registry Edit (Regedit.exe from the start menu)

- Navigate to HKEY_CURRENT_USER \ Software \ Microsoft \ Windows \ CurrentVersion \ Explorer \ FileExts \ .ext \ UserChoice, where .ext is replaced by the file extension you are trying to modify

- If no UserChoice item exists here, go up one level to the one named after the extension you're looking for.

- Note the value of this field, which is what the file type in question is known as to Windows.

- Now go to HKEY_CLASSES_ROOT \ yourfiletype \ DefaultIcon in Registry Edit, where yourfiletype is replaced with the value found in the extension data above.

- Change the value here to the path/filename of the desired icon. If no DefaultIcon item exists, create one under the file type.

- Icon paths can be the name of a .ico file, or an .exe or .dll that contains an icon; in cases where multiple icon images are in a file, the name needs to be suffixed with a comma and a number which gives the index of the icon within the file, where 0 is the first one. The icon picker which you can get while changing icons for a folder/directory can be helpful here; if you choose an exe/dll file, it shows all icons in the file and if you count from left to right and top to bottom you can determine the index of the one you want.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [Windows Programmer's Reference](https://archive.org/details/bitsavers_microsoftwgrammersReference1990_37374895), Microsoft, 1990, section 9.2
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICO), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 815
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/ico.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ico.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 481
- [Wikipedia: ICO (file format)](https://en.wikipedia.org/wiki/ICO_%28file_format%29)
