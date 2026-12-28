---
id: imzml
name: "imzML"
also_known_as: ["imaging mzML"]
kinds: ["scientific or geospatial"]
extensions: ["imzML", "ibd"]
mime_types: []
platforms: []
developers: ["Justus Liebig University Giessen, in the EU project COMPUTIS"]
first_released: "2009"
date_basis: "release candidate 1 of version 1.1.0 is dated 31 August 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["original software"]
---

# imzML

imzML holds mass spectrometry images: for every point of a scanned sample it stores a whole mass spectrum. A picture is made by choosing a small range of masses and drawing the measured strength in that range as the brightness of each point. The data is a pair of files, an XML file with the description and a binary file with the numbers.

## How to recognise it

The two files have the same name. The `.imzML` file is XML and follows mzML 1.1.0, with the namespace `http://psi.hupo.org/ms/mzml` and terms that begin with `IMS:`. The `.ibd` file starts with 16 bytes that are a UUID. The same UUID stands in the XML file, in the term `IMS:1000080`.

## Versions and variants

- **Continuous** (`IMS:1000030`): all spectra share one list of masses, stored once.
- **Processed** (`IMS:1000031`): every spectrum has its own list of masses.

## What opens it

| Program | What it does |
|---|---|
| [pyimzML](https://github.com/alexandrovteam/pyimzML) | Python library, reads and writes both kinds and makes a picture for a chosen mass |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [imzML 1.1.0 RC1 specification](https://web.archive.org/web/20230604210446id_/https://ms-imaging.org/wp-content/uploads/2009/08/specifications_imzML1.1.0_RC1.pdf) (PDF, archived copy; the site is gone), by the makers of the format, 31 August 2009
- [ImzMLParser.py](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/pyimzml/ImzMLParser.py) and [ImzMLWriter.py](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/pyimzml/ImzMLWriter.py), reader and writer of pyimzML

## Samples

Test files of pyimzML:

- [Example_Continuous.imzML](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/tests/data/Example_Continuous.imzML) (23,898 bytes) with [Example_Continuous.ibd](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/tests/data/Example_Continuous.ibd) (335,976 bytes)
- [Example_Processed.imzML](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/tests/data/Example_Processed.imzML) (23,929 bytes) with [Example_Processed.ibd](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/tests/data/Example_Processed.ibd) (604,744 bytes)

## Original software

Not found. The titles of archive.org were searched for "imzML", "MSiReader" and "BioMap". The format's own site, ms-imaging.org, could be opened but showed no text.

## Related formats

The XML part is mzML, the general exchange format for mass spectra. [Cameca SIMS image (IM)](../c/cameca-sims-im.md) is a file of one instrument maker with images for a few masses only.

## Technical specification

All numbers in the `.ibd` file are little-endian. The specification allows integers of 1, 2, 4 and 8 bytes and floating point numbers of 4 and 8 bytes; the XML file names the type of each array.

**The `.ibd` file**

| Kind | Order of the contents |
|---|---|
| Continuous | 16-byte UUID, one array of masses (m/z), then one array of strengths for each spectrum |
| Processed | 16-byte UUID, then for each spectrum its array of masses and its array of strengths |

**Terms in the XML file**

| Term | Meaning |
|---|---|
| `IMS:1000080` | UUID, equal to the first 16 bytes of the `.ibd` file |
| `IMS:1000090`, `IMS:1000091` | checksum of the `.ibd` file: MD5, SHA-1 |
| `IMS:1000030`, `IMS:1000031` | continuous, processed |
| `IMS:1000042`, `IMS:1000043` | number of points across (x) and down (y) |
| `IMS:1000044`, `IMS:1000045` | size of the scanned area in x and y |
| `IMS:1000046`, `IMS:1000047` | size of a point in x and y |
| `IMS:1000050`, `IMS:1000051`, `IMS:1000052` | place of a spectrum: x, y and, if used, z |
| `IMS:1000102` | place of an array in the `.ibd` file, in bytes from its start |
| `IMS:1000103` | number of values in the array |

Each spectrum has a `scan` element with its place and one `binaryDataArray` for each array. The places count from 1; x = 1, y = 1 is the top left corner. In plain mzML the numbers themselves stand in the `binary` element. Here that element is empty and the two lengths beside it are 0. Further terms tell the order in which the points were scanned.

## Open questions and notes

- pyimzML can also write arrays packed with zlib, and its reader unpacks them.
- pyimzML corrects the array places of some large files, where the program that wrote them stored the place as a signed 32-bit number.
- The version read for this page is a release candidate. Whether the final text differs is not known.

## Sources

- [imzML 1.1.0 RC1 specification](https://web.archive.org/web/20230604210446id_/https://ms-imaging.org/wp-content/uploads/2009/08/specifications_imzML1.1.0_RC1.pdf)
- [ImzMLParser.py](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/pyimzml/ImzMLParser.py)
- [ImzMLWriter.py](https://github.com/alexandrovteam/pyimzML/blob/d84f61ee5a3242d72c594f5210c611383bd9764a/pyimzml/ImzMLWriter.py)
