---
id: ptgui-project
name: "PTGui project"
also_known_as: ["PTGui script"]
kinds: ["document, catalogue or container"]
extensions: ["pts", "ptgbatch"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["New House Internet Services"]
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
needs: ["date", "specification"]
---

# PTGui project

Project file of PTGui, a program that joins photos into a panorama. It keeps the settings of the panorama and points to the photos. There are two forms: the old one extends the script files of Panorama Tools, and the one since version 11 (June 2018) is JSON.

## How to recognise it

Text files in both forms. The form of version 11 starts with `{`, according to a TrID definition made from 11 files. Files of the old form start with `# ptGui project file`, and those of the old trial version with `# PTGui Trial Project File`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PTGui](https://ptgui.com/) | the program itself; version 11 and later also reads the old projects and can export a project for version 10 |

## Documentation

- [PTGui version history](https://ptgui.com/versionhistory.html): the change of format in version 11.0 of 19 June 2018
- [TrID: PTGui Pro 11 project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-pro-11.trid.xml): text found in the new form
- [TrID: PTGui project (trial version)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-trial.trid.xml): the first bytes of the old form
- [TrID: PTGui project (old)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts.trid.xml): the first bytes of the old form

## Samples

- Projects of AMD's stitching example: [RicohThetaV_4k.pts](https://github.com/GPUOpen-LibrariesAndSDKs/AMF/blob/57ee0cfb0e1a08d9041f77435653794c1b012be0/amf/public/samples/CPPSamples/Stitch/PTGuiProjects/RicohThetaV_4k.pts) (4,767 bytes), [ZCam_1080p.pts](https://github.com/GPUOpen-LibrariesAndSDKs/AMF/blob/57ee0cfb0e1a08d9041f77435653794c1b012be0/amf/public/samples/CPPSamples/Stitch/PTGuiProjects/ZCam_1080p.pts) (8,005 bytes) and [Gopro_1440p.pts](https://github.com/GPUOpen-LibrariesAndSDKs/AMF/blob/57ee0cfb0e1a08d9041f77435653794c1b012be0/amf/public/samples/CPPSamples/Stitch/PTGuiProjects/Gopro_1440p.pts) (44,228 bytes)
- Templates of pano-tools: [nadir_extract.pts](https://github.com/Tour-360/pano-tools/blob/832707f58ead1f256a1ff8c7308169dbc1543d54/templates/ptgui/nadir_extract.pts) (3,138 bytes) and [sigma8.pts](https://github.com/Tour-360/pano-tools/blob/832707f58ead1f256a1ff8c7308169dbc1543d54/templates/ptgui/sigma8.pts) (4,572 bytes)
- [Under the Bridge PTGui v12.pts](https://github.com/Kartaverse/Kartascript/blob/0e7033975412a3915cfc6083071d6fb4607877ec/Demo%20PT/Under%20the%20Bridge%20PTGui%20v12.pts) (37,928 bytes), from Kartascript: version 12, so the newer form

## Original software

- [PTGui](https://ptgui.com/download.html), the download page of the maker

## Related formats

- [PanoramaStudio project (PAP)](../p/panoramastudio-project.md): project file of another panorama program

## Technical specification

The insides are not described in the sources opened here. The maker says that the old form had grown out of the script files of Panorama Tools, and that new functions no longer fitted into it.

## Open questions and notes

- Still to find out: the inside of the JSON form

## Sources

- Date: no source
- [PTGui version history](https://ptgui.com/versionhistory.html)
- [TrID: PTGui Pro 11 project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-pro-11.trid.xml)
- [TrID: PTGui project (trial version)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-trial.trid.xml)
