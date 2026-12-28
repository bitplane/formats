---
id: rights-management-protected-picture
name: "Rights Management protected picture (PFile)"
also_known_as: ["PFile", "Azure Information Protection protected picture"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["pjpg", "pjpeg", "pjpe", "ppng", "ptif", "ptiff", "pbmp", "pgif", "pjfif", "pfile"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "MIME type"]
---

# Rights Management protected picture (PFile)

Picture locked with Microsoft's Rights Management. The whole JPEG, PNG, TIFF, BMP or GIF lies encrypted in an envelope, and only the people it was locked for can open it. The letter `p` is put before the usual ending: `.jpg` becomes `.pjpg`.

## How to recognise it

Begins with `.pfile` (hex `2E 70 66 69 6C 65`).

## Versions and variants

- `.pjpg`, `.pjpeg`, `.pjpe`, `.pjfif`, `.ppng`, `.ptif`, `.ptiff`, `.pbmp`, `.pgif`: pictures. The reader can hold people to rights such as looking only
- `.pfile`: any other file, with `.pfile` added to the full name. Who opens it has the plain file

## What opens it

| Program | What it does |
|---|---|
| [Rights Management SDK for C++](https://github.com/AzureAD/rms-sdk-for-cpp/tree/0e5d54a030008c5c0f70d8d3d0695fa0722b6ab6/) | Microsoft's opened library; reads and writes the envelope. Decrypting needs the service and a user with rights |
| Azure Information Protection viewer | Microsoft's own viewer |

## Documentation

- [`PfileHeaderReader.cpp`](https://github.com/AzureAD/rms-sdk-for-cpp/blob/0e5d54a030008c5c0f70d8d3d0695fa0722b6ab6/sdk/rms_sdk/PFile/PfileHeaderReader.cpp) and [`PfileHeaderWriter.cpp`](https://github.com/AzureAD/rms-sdk-for-cpp/blob/0e5d54a030008c5c0f70d8d3d0695fa0722b6ab6/sdk/rms_sdk/PFile/PfileHeaderWriter.cpp): the header in Microsoft's code
- [IPCF_PROTECTED_FILE_HEADER](https://msdn.microsoft.com/en-us/library/dn771759%28v=vs.85%29): the header in Microsoft's documentation, with a part left out
- [File types of the client](https://learn.microsoft.com/en-us/previous-versions/azure/information-protection/rms-client/client-admin-guide-file-types): all the endings
- [Supported file types](https://learn.microsoft.com/en-us/information-protection/develop/concept-supported-filetypes): the same for the newer SDK

## Samples

- [Test files of the SDK](https://github.com/AzureAD/rms-sdk-for-cpp/tree/0e5d54a030008c5c0f70d8d3d0695fa0722b6ab6/tools/TestResources): text files in `.pfile` envelopes, no picture

## Original software

- [Microsoft Purview Information Protection Viewer 3.2.181.0](https://www.microsoft.com/en-us/download/details.aspx?id=54536): 11 November 2026, for Windows; opens protected files for people with the right to see them

## Related formats

None known.

## Technical specification

From Microsoft's code. Numbers have 4 bytes, low byte first, unless said otherwise.

| Contents | Note |
|---|---|
| `.pfile` | 6 bytes |
| main version, sub version | each below 256 |
| length of a clear text | then the text itself, for people whose program cannot open the file |
| size of the header | |
| offset and length of the original ending | |
| offset and length of the licence | |
| offset of the encrypted contents | |
| size of the original file | 8 bytes, from version 2.1 on |
| offset and length of the metadata | from version 2.1 on |

After it come the ending, the licence, the metadata and the encrypted contents, at the offsets given.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`PfileHeaderReader.cpp`](https://github.com/AzureAD/rms-sdk-for-cpp/blob/0e5d54a030008c5c0f70d8d3d0695fa0722b6ab6/sdk/rms_sdk/PFile/PfileHeaderReader.cpp)
- [`PfileHeaderWriter.cpp`](https://github.com/AzureAD/rms-sdk-for-cpp/blob/0e5d54a030008c5c0f70d8d3d0695fa0722b6ab6/sdk/rms_sdk/PFile/PfileHeaderWriter.cpp)
- [IPCF_PROTECTED_FILE_HEADER](https://msdn.microsoft.com/en-us/library/dn771759%28v=vs.85%29)
- [File types of the client](https://learn.microsoft.com/en-us/previous-versions/azure/information-protection/rms-client/client-admin-guide-file-types)
- [Supported file types](https://learn.microsoft.com/en-us/information-protection/develop/concept-supported-filetypes)
