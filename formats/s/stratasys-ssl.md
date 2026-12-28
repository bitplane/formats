---
id: stratasys-ssl
name: "Stratasys slice file"
also_known_as: ["Stratasys Layer File", "QuickSlice SLC", "SSL"]
kinds: ["vector", "3D model or scene"]
extensions: ["ssl", "slc", "sml"]
mime_types: []
platforms: ["Windows", "Unix"]
developers: ["Stratasys"]
first_released: "<=2001"
date_basis: "sourced limit: 3D Object Converter knew both kinds by August 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "date", "reverse engineering"]
---

# Stratasys slice file

Outlines of the layers of a part, for the early 3D printers of Stratasys. The files come from QuickSlice, the maker's own program for them.

## How to recognise it

By the endings. No signature was found. The ending `.slc` is also that of the slice files of [3D Systems](../0-9/3d-systems-slc.md).

## Versions and variants

| Ending | Content |
|---|---|
| `.slc` | outlines of the layers in QuickSlice |
| `.sml` | paths of the tool in QuickSlice |
| `.ssl` | outlines of the layers. Netfabb knows V0 and V20 |

3D Object Converter ties `.ssl` to a machine called Genisys Xs, and says that it holds slices or HPGL.

## What opens it

| Program | What it does |
|---|---|
| QuickSlice (closed) | the maker's own program |
| Netfabb (Windows, closed) | writes `.ssl` |
| 3D Object Converter (Windows, closed) | reads both, by its history |

## Documentation

- [Slice formats of Netfabb](https://help.autodesk.com/cloudhelp/2021/ENU/NETF/files/GUID-D55AAF31-EE42-48BF-A829-DBF98FD9FA44.htm)
- [Stratasys FDM 1650](https://wiki.london.hackspace.org.uk/view/Equipment/Stratasys_FDM_1650/Legacy), notes of the London Hackspace on an old machine, with the files of QuickSlice
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

No copy of QuickSlice was found. The London Hackspace knows of versions 5.0, 6.0, 6.1, 6.2 and 6.4.

## Related formats

- [3D Systems SLC](../0-9/3d-systems-slc.md): the slice files of another maker with the same ending

## Technical specification

Nothing is known about the bytes. When Netfabb writes V20, one can choose that all outlines are left open.

## Open questions and notes

Whether `.ssl` and the `.slc` of QuickSlice are built alike is not known. They share this page because they belong to the same maker and the same step of the work.

## Sources

- [Slice formats of Netfabb](https://help.autodesk.com/cloudhelp/2021/ENU/NETF/files/GUID-D55AAF31-EE42-48BF-A829-DBF98FD9FA44.htm)
- [Stratasys FDM 1650](https://wiki.london.hackspace.org.uk/view/Equipment/Stratasys_FDM_1650/Legacy)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
