---
id: sealedmedia-sealed-image
name: "SealedMedia sealed images"
also_known_as: ["Softseal"]
kinds: ["raster"]
extensions: ["sgif", "sgi", "s1g", "sjpg", "sjp", "s1j", "spng", "spn", "s1n"]
mime_types: ["image/vnd.sealedmedia.softseal.gif", "image/vnd.sealedmedia.softseal.jpg", "image/vnd.sealed.png"]
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["SealedMedia"]
first_released: "<=2003"
date_basis: "sourced; the date of the registration"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "original software"]
---

# SealedMedia sealed images

GIF, JPEG and PNG pictures locked by SealedMedia, a maker of copy protection. The picture is encrypted, and only the company's viewer, the Unsealer, shows it, and only as far as the owner allows.

## How to recognise it

The registrations give extensions but no fixed beginning.

## Versions and variants

| Picture inside | Extensions | MIME type |
|---|---|---|
| [GIF](../g/gif.md) | `.sgif`, `.sgi`, `.s1g` | `image/vnd.sealedmedia.softseal.gif` |
| [JPEG](../j/jpeg.md) | `.sjpg`, `.sjp`, `.s1j` | `image/vnd.sealedmedia.softseal.jpg` |
| [PNG](../p/png.md) | `.spng`, `.spn`, `.s1n` | `image/vnd.sealed.png` |

## What opens it

| Program | What it does |
|---|---|
| Unsealer (Windows, Mac OS 9, Mac OS X) | SealedMedia's own viewer, a plug-in for Internet Explorer and Netscape. It gets the user's rights from a licence server that the owner of the files runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- IANA: [softseal.gif](https://www.iana.org/assignments/media-types/image/vnd.sealedmedia.softseal.gif), [softseal.jpg](https://www.iana.org/assignments/media-types/image/vnd.sealedmedia.softseal.jpg), [sealed.png](https://www.iana.org/assignments/media-types/image/vnd.sealed.png)
- [SealedMedia's products](https://web.archive.org/web/20020606005510/http://www.sealedmedia.com/products/), 2002: the kinds of files that can be sealed
- [Parts of the system](https://web.archive.org/web/20020607031939/http://www.sealedmedia.com/products/components.shtml), 2002: Unsealer, sealing tools and licence server

## Samples

No sealed picture was found. Two sealed PDF files of the same family are in the web archive, SealedMedia's own release notes. They were not opened:

- [SealedMedia_ReleaseNotes_41.spdf](https://web.archive.org/web/20070804233932/http://help.sealedmedia.com/documents/repository/4.1/SealedMedia_ReleaseNotes_41.spdf) (344 kB)
- [Win_Unsealer_ReleaseNotes_33.spdf](https://web.archive.org/web/20070804234200/http://help.sealedmedia.com/documents/repository/3.3/Win_Unsealer_ReleaseNotes_33.spdf) (301 kB)

## Original software

No copy was found. SealedMedia's site is in the web archive, but not the installers. In January 2006 it [offered](https://web.archive.org/web/20060111232443/http://download.sealedmedia.com/unsealer/select.asp?&os=unknown&supportWarning=unsupported_os&whereFrom=undefined) the Unsealer 4.1.9.1 for Windows, 2.4.8.2 for Mac OS 9 and 3.1.22.7 for Mac OS X. The Unsealer was [free](https://web.archive.org/web/20051230085903/http://download.sealedmedia.com/unsealer/index.asp). The tools for sealing were in it too, but needed a licence ([overview of 2002](https://web.archive.org/web/20020607031939/http://www.sealedmedia.com/products/components.shtml)).

## Related formats

- [SGI image](../s/sgi-image-file-format.md): another format with the extension `.sgi`

## Technical specification

Not known. The registrations say that the format is private and encrypted with well-known methods.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.iana.org/assignments/media-types/image/vnd.sealed.png> (created in 2003)
- SealedMedia, copies in the web archive: [products](https://web.archive.org/web/20020606005510/http://www.sealedmedia.com/products/), [parts of the system](https://web.archive.org/web/20020607031939/http://www.sealedmedia.com/products/components.shtml), [Unsealer](https://web.archive.org/web/20051230085903/http://download.sealedmedia.com/unsealer/index.asp), [list of versions](https://web.archive.org/web/20060111232443/http://download.sealedmedia.com/unsealer/select.asp?&os=unknown&supportWarning=unsupported_os&whereFrom=undefined)
