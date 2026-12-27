---
id: viewpoint-metastream
name: "Viewpoint scene (MTX and MTS)"
also_known_as: ["MetaStream 3", "MTS3", "Viewpoint Experience Technology", "VET"]
kinds: ["3D model or scene"]
extensions: ["mtx", "mtz", "mts"]
mime_types: ["application/metastream"]
platforms: ["Windows", "Classic Mac OS"]
developers: ["MetaCreations", "Viewpoint Corporation"]
first_released: "2000"
date_basis: "sourced: Metastream 3.0 was announced on 29 March 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification"]
---

# Viewpoint scene (MTX and MTS)

Files for 3D objects on web pages, shown by the Viewpoint browser plug-in. An `.mtx` file describes the scene in XML, and an `.mts` file next to it holds the packed geometry and pictures.

## How to recognise it

The `.mtx` file is XML text. Its outermost tag is `<MTSScene Version="`, and many files start with it. Others have the line `<?xml version="1.0"?>` and comments first. One of the maker's samples has the comment "Viewpoint Experience Technology scene description file."

The maker told web servers to send all three kinds as `application/metastream`.

## Versions and variants

| Ending | Contents |
|---|---|
| `.mtx` | the scene as XML |
| `.mtz` | the same, compressed |
| `.mts` | compressed geometry, textures, light maps, panoramas and sound |

The first name was Metastream 3 (MTS3). An older [MetaStream 3D file format](http://web.archive.org/web/19981203153053/http://www.metastream.com:80/about/) of 1998, by Intel and MetaCreations, also used `.mts`. How much the two have in common is not known.

## What opens it

| Program | What it does |
|---|---|
| Viewpoint Scene Builder | the maker's editor: loads and writes `.mtx` files |
| Viewpoint Media Player | the original viewer |
| Okino PolyTrans and NuGraf | write all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Okino: [the Viewpoint VET exporter](https://www.okino.com/conv/exp_vet.htm)
- TrID: [definition for the scene file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mtx-ms.trid.xml)
- Viewpoint: [Technical Overview](http://web.archive.org/web/20030316203521/http://www.viewpoint.com/developerzone/docs/tech_overview.pdf) of 2002 (PDF, 43 pages, in the web archive): the order of the parts of an `.mtx` file and its most important tags
- Viewpoint: [Creating 3D Rich Media Web Applications](http://web.archive.org/web/20030805220431/http://www.viewpoint.com:80/developerzone/docs/creating_3d_web_apps.pdf) of 2002 (PDF, 49 pages, in the web archive): which files belong to a scene
- Viewpoint: [Creating Interactive Viewpoint Technology Content](http://web.archive.org/web/20031004142334/http://www.viewpoint.com:80/developerzone/docs/creating_interactive_content.pdf), version 3.0.7 (PDF with the date December 2001, made again in June 2003, 89 pages, in the web archive): all the tags for actions
- Viewpoint: [list of its documents](http://web.archive.org/web/20030803045809/http://www.viewpoint.com/developerzone/5-222.html) in 2003. The most complete one, the XML Reference Guide, was a web site of its own, and no copy of it was found

## Samples

These are copies of files from the maker's own site, in the web archive:

- [sample.mtx](http://web.archive.org/web/20021221195751id_/http://www.viewpoint.com:80/developerzone/vet_content/bkey_example/sample.mtx), a small scene written by Carrara Studio
- [3dinstall.mts](http://web.archive.org/web/20020405212648/http://www.viewpoint.com:80/developerzone/download/installer_files/3dinstall.mts), about 14 KB. The archive's index has a `3dinstall.mtz` of March 2002 from the same folder too, but it gave an error
- [CubeDemo.zip](http://web.archive.org/web/20001002151810/http://www.metastream.com:80/cubedemo/CubeDemo.zip), an example of 2000 (111 KB)

Only `sample.mtx` was opened for this page.

## Original software

- [Viewpoint Media Player 3.2.2.26 and 3.5.0.61](https://archive.org/details/viewpoint-media-player-builds) (2005) for Windows
- [Viewpoint Scene Builder 3.0.10.13](http://web.archive.org/web/20021111095751/http://metastream.com:80/developerzone/software/SceneBuilderInstaller_3_0_10_13.exe) (2002), the installer in the web archive
- [Metastream's page of tools](http://web.archive.org/web/20000829071730/http://www.metastream.com:80/developercentral/midcontentdevs_cctools.html) of August 2000, with the first Scene Builder, and [Viewpoint's page of tools](http://web.archive.org/web/20010814212908/http://www.viewpoint.com:80/developerzone/5-21.html) of 2001, with the exporters for 3ds Max, Maya and LightWave and a list of other programs that write the files

None of them was opened for this page.

## Related formats

None known.

## Technical specification

According to Okino, the `.mtx` file has the settings of the scene, the tree of objects, the camera and all animation. Names in it can't have a full stop. The `.mts` file stores only triangles, and can pack them with wavelets.

How the bytes of the `.mts` file are arranged isn't described there.

## Open questions and notes

- TrID gives the tag `<MTSScene Version="` as the first bytes, from 7 sample files. The sample named above begins differently.
- `.mts` is also the ending of video files from camcorders, which have nothing to do with this.
- No free reader was found with a code search on GitHub.

## Sources

- Date: <https://en.wikipedia.org/wiki/Viewpoint_Corporation>
- [the Viewpoint VET exporter](https://www.okino.com/conv/exp_vet.htm)
- [definition for the scene file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mtx-ms.trid.xml)
- [Metastream Launches 3D Visualization Upgrade](https://www.internetnews.com/it-management/metastream-launches-3d-visualization-upgrade), 29 March 2000: the date
- [Technical Overview](http://web.archive.org/web/20030316203521/http://www.viewpoint.com/developerzone/docs/tech_overview.pdf)
- [Creating 3D Rich Media Web Applications](http://web.archive.org/web/20030805220431/http://www.viewpoint.com:80/developerzone/docs/creating_3d_web_apps.pdf)
- [How to set the MIME type](http://web.archive.org/web/20011007170239/http://www.viewpoint.com:80/developerzone/techdocs/mimetypes.html)
- [Release notes of the player for the Macintosh](http://web.archive.org/web/20030519045748/http://www.viewpoint.com/developerzone/docs/vmp_mac_3010_relnotes.pdf): Mac OS 8.5 to 9
- [The older MetaStream 3D file format](http://web.archive.org/web/19981203153053/http://www.metastream.com:80/about/), as described in 1998
- [Metastream's tools in August 2000](http://web.archive.org/web/20000829071730/http://www.metastream.com:80/developercentral/midcontentdevs_cctools.html)
