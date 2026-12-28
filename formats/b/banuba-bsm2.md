---
id: banuba-bsm2
name: "Banuba Face AR mesh (BSM2)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["bsm2", "toml"]
mime_types: []
platforms: ["Android", "iOS", "Windows", "macOS"]
developers: ["Banuba"]
first_released: "<=2020"
date_basis: "sourced limit: the first public examples for Android, 10 March 2020"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "date"]
---

# Banuba Face AR mesh (BSM2)

The meshes with bones of the Face AR SDK of Banuba, a kit that puts masks and effects on faces in the camera picture. `cfg.toml` describes the effect that uses the mesh.

## How to recognise it

By the ending. No signature was found.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.bsm2` with `cfg.toml` | loads | shapes, materials, texture coordinates, bones | 10.0, December 2022 |

## What opens it

| Program | What it does |
|---|---|
| Banuba Face AR SDK (closed) | the kit itself; its effects use these meshes |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

The maker once had a page on the format, "Skinned mesh file format (.bsm2)". Its [address](https://docs.banuba.com/face-ar-sdk/effect_constructor/reference/skinned_mesh_file_format) now shows only the introduction to the kit.

- [Documentation of the Face AR SDK](https://docs.banuba.com/face-ar-sdk/effect_constructor/reference/skinned_mesh_file_format)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

The maker has effects with their meshes in its examples on GitHub:

- [Effects for Android](https://github.com/Banuba/quickstart-android/tree/e8a8023bbdfdf56ab2de1f37a42d933ba95add8c/effect_player_realtime_preview/src/main/assets/bnb-resources/effects): `PineappleGlasses.bsm2` (134,215 bytes) and `TrollGrandma.bsm2` (580,664 bytes), each in the folder `meshes` of the effect
- [Avatar](https://github.com/Banuba/banuba-sdk-android-samples/tree/0304cd89c5a409f0367f92c2053cd85655de092f/avatar/src/main/assets/bnb-resources/effects/Avatar_effect/meshes): body, brows and other parts
- [Effects for Android, March 2020](https://github.com/Banuba/quickstart-android/tree/2fd821d2272b5600fc7339afde50dba1dcd61cb6): the oldest, with `Cut.bsm2` and `Hair.bsm2` in the effect UnluckyWitch

None of them was opened for this page.

## Original software

- [Face AR SDK for Windows and macOS](https://github.com/Banuba/FaceAR-SDK-desktop-releases/releases): versions 1.9.1 (November 2023) to 1.18.7 (November 2026)

The [examples](https://docs.banuba.com/far-sdk/tutorials/development/samples/) need a client token from the maker. It was not opened for this page.

## Related formats

None known.

## Technical specification

Nothing is known about the bytes.

## Open questions and notes

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [address](https://docs.banuba.com/face-ar-sdk/effect_constructor/reference/skinned_mesh_file_format)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
- Date: [examples for Android, 10 March 2020](https://github.com/Banuba/quickstart-android/tree/2fd821d2272b5600fc7339afde50dba1dcd61cb6)
- [Effects for Android](https://github.com/Banuba/quickstart-android/tree/e8a8023bbdfdf56ab2de1f37a42d933ba95add8c/effect_player_realtime_preview/src/main/assets/bnb-resources/effects)
- [Avatar](https://github.com/Banuba/banuba-sdk-android-samples/tree/0304cd89c5a409f0367f92c2053cd85655de092f/avatar/src/main/assets/bnb-resources/effects/Avatar_effect/meshes)
- [Face AR SDK for Windows and macOS](https://github.com/Banuba/FaceAR-SDK-desktop-releases/releases)
- [Samples of the Face AR SDK](https://docs.banuba.com/far-sdk/tutorials/development/samples/)
