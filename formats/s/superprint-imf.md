---
id: superprint-imf
name: "SuperPrint spool file (IMF)"
also_known_as: ["IMF"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Zenographics"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples"]
---

# SuperPrint spool file (IMF)

A file in which the Windows printer programs SuperPrint and SuperRip by Zenographics kept a print job. It took the place of the Windows metafile that is usual for this. A second program then turned it into the language of the printer.

## How to recognise it

The number DCA99ADC (hex) as the first 4 bytes of every element

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SuperPrint, SuperRip | make the files and turn them into data for a printer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Undocumented Printing: IMF](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/imf), archived: the header of an element and the list of messages. It points to a page of Zenographics that is gone.

## Samples

None recorded yet.

## Original software

- [PC Advisor March 1997](https://archive.org/details/pc-advisor-march-1997), an image of a magazine's disc: an installer of Zenographics' SuperQueue of 1996 in the folder `SUPERQUE`

SuperQueue is the part of SuperPrint that holds the print jobs, by the book [Windows 3.1 Secrets](https://archive.org/details/Windows_3.1_Secrets_Revised_and_Expanded) (1992). Whether this version writes IMF files was not checked. The installer was not opened for this page.

## Related formats

- [Enhanced Metafile](../e/enhanced-metafile.md): what Windows uses for the same job
- [LAVAFLOW (Zenographics printer language)](../l/lavaflow.md): a printer language of Zenographics

## Technical specification

From Undocumented Printing. The file is a chain of elements. Each has a header of 32 bytes, which is eight numbers of 4 bytes:

| Offset | Meaning |
|---|---|
| 0 | DCA99ADC (hex), the start of an element |
| 4 | size of this element in bytes |
| 8 | size of the link block at its end, or 0 |
| 12 | size of the element before |
| 16 | message: what the element is |
| 20 | more about the message |
| 24 | process ID |
| 28 | number of data blocks |

After the header stand 4 bytes for each data block with its offset, then the data blocks, then the link block.

Messages: 0 control, 1 start of the document, 2 start of a page, 3 end of a page, 4 end of the document, 5 reset, 6 cache, 7 cached character, 8 object, 9 bitmap object, 10 object without clipping, 11 pattern brush, 12 details of the document, 13 details of the page. The last two may be left out.

For a control element the field at 20 is 2 for a file that can be read in any order, or FFFFFFFF for the end of the file.

## Open questions and notes

- The source does not say what is inside the data blocks, from where their offsets count, or the byte order.
- A table further down the same page gives 20 bytes for the header. The eight fields add up to 32.

## Sources

- Date: no source
- [Undocumented Printing: IMF](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/imf)
