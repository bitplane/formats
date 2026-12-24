---
id: p-touch-editor-label
name: "Brother P-touch Editor label"
also_known_as: ["LBX", "LBT"]
kinds: ["document, catalogue or container", "raster and vector"]
extensions: ["lbx", "lbt"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Brother"]
first_released: "<=2012"
date_basis: "limit: date of a sample"
registry_ids:
  just_solve: "P-touch Editor Label"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Brother P-touch Editor label

Labels for the label printers of Brother. P-touch Editor makes `.lbx` files, and the smaller P-touch Editor Lite makes `.lbt` files.

## How to recognise it

- `.lbx`: a ZIP file with `label.xml` and `prop.xml`
- `.lbt`: begins with ASCII `PLL` and has names in UTF-16, by TrID's sample files

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| P-touch Editor | makes and opens `.lbx` |
| P-touch Editor Lite | makes and opens `.lbt` |
| bil-lbx | a library that reads and writes `.lbx`; most of its code was written with an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [An unpacked `.lbx` file from 2012](https://github.com/Alecto3-D/brother-p-touch-editor-format/blob/da55103d46184cbbf8079ee8a4f25ba2e21bc7f9/label.xml), with [a note](https://github.com/Alecto3-D/brother-p-touch-editor-format/blob/da55103d46184cbbf8079ee8a4f25ba2e21bc7f9/README) and [its properties](https://github.com/Alecto3-D/brother-p-touch-editor-format/blob/da55103d46184cbbf8079ee8a4f25ba2e21bc7f9/prop.xml)
- [bil-lbx](https://github.com/orochi235/bil-lbx), a library with a description of the file
- [ArchiveTeam wiki: P-touch Editor Label](http://fileformats.archiveteam.org/wiki/P-touch_Editor_Label)
- [TrID's list](https://mark0.net/soft-trid-deflist-l.html)

## Samples

- [The parts of a file from 2012](https://github.com/Alecto3-D/brother-p-touch-editor-format/blob/da55103d46184cbbf8079ee8a4f25ba2e21bc7f9/README)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

### LBX

From the sample of 2012 and the notes of bil-lbx. No description by Brother was found.

| File in the ZIP | Contents |
|---|---|
| `label.xml` | the label |
| `prop.xml` | program, author, dates |
| `Object1.tif`, `Object2.bmp` and so on | pictures: TIFF in the sample made on a Mac, BMP by bil-lbx |

The root of `label.xml` is `pt:document`, with `version` and `generator`. The namespaces begin with `http://schemas.brother.info/ptouch/2007/lbx/`. In `pt:body` there is a `style:sheet` for each sheet:

| Element | Contents |
|---|---|
| `style:paper` | `width`, `height`, margins, `orientation`, `autoLength`, `printerName` |
| `style:backGround` | the part that is printed: `x`, `y`, `width`, `height` |
| `pt:objects` | the objects |

All sizes are in points, with the letters `pt`. With `orientation="landscape"`, `width` is the width of the tape and x runs along its length. With `autoLength="true"`, `height` is only the greatest length allowed. The true length comes from `style:backGround`.

| Object | Own parts |
|---|---|
| `text:text` | `pt:data` with the characters. Each `text:stringItem` has a font and `charLen`, the number of characters it is for |
| `image:image` | `image:imageStyle` with the `fileName` in the ZIP, brightness, contrast, crop, and the way to turn it into black and white |
| `barcode:barcode` | `barcode:barcodeStyle` with `protocol`, such as QRCODE, and `pt:data` with the contents |

Each object has a `pt:objectStyle` with `x`, `y`, `width`, `height`, `angle` and `flip`, and in it a pen and a brush. Colours are written `#RRGGBB`.

## Open questions and notes

None recorded yet.

## Sources

- [An unpacked `.lbx` file from 2012](https://github.com/Alecto3-D/brother-p-touch-editor-format/blob/da55103d46184cbbf8079ee8a4f25ba2e21bc7f9/label.xml)
- [a note](https://github.com/Alecto3-D/brother-p-touch-editor-format/blob/da55103d46184cbbf8079ee8a4f25ba2e21bc7f9/README)
- [its properties](https://github.com/Alecto3-D/brother-p-touch-editor-format/blob/da55103d46184cbbf8079ee8a4f25ba2e21bc7f9/prop.xml)
- [bil-lbx](https://github.com/orochi235/bil-lbx)
- [ArchiveTeam wiki: P-touch Editor Label](http://fileformats.archiveteam.org/wiki/P-touch_Editor_Label)
- [TrID's list](https://mark0.net/soft-trid-deflist-l.html)
