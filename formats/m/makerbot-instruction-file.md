---
id: makerbot-instruction-file
name: "MakerBot instruction file"
also_known_as: ["MakerBot print file", "JSON toolpath"]
kinds: ["3D model or scene"]
extensions: ["makerbot"]
mime_types: ["application/x-makerbot", "application/x-makerbot-sketch", "application/x-makerbot-replicator_plus"]
platforms: []
developers: ["MakerBot"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: "MakerBot instruction file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# MakerBot instruction file

A sliced model for the MakerBot printers from the fifth generation on, among them the Method and Sketch series. It holds the path of the nozzle, the settings and small pictures for the display.

## How to recognise it

- A ZIP archive with the entries `meta.json` and `print.jsontoolpath` or `print.gcode`.

## Versions and variants

| MIME type in Cura | Path |
|---|---|
| `application/x-makerbot` | `print.jsontoolpath` (Method) |
| `application/x-makerbot-replicator_plus` | `print.jsontoolpath`, one nozzle |
| `application/x-makerbot-sketch` | `print.gcode`, plain G-code |

## What opens it

| Program | What it does |
|---|---|
| UltiMaker Cura | writes the files |
| Dulcificum | library of the same maker; reads and writes the path |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Writer in Cura: [MakerbotWriter.py](https://github.com/Ultimaker/Cura/blob/8169ee22b0a4a6d7b9c740586c6d35ada726cca4/plugins/MakerbotWriter/MakerbotWriter.py)
- Reader and writer for the path: [mgjtp_json_to_command.cpp](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/src/miracle_jtp/mgjtp_json_to_command.cpp), [mgjtp_command_to_json.cpp](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/src/miracle_jtp/mgjtp_command_to_json.cpp), [names of commands and tags](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/include/dulcificum/miracle_jtp/mgjtp_mappings_json_key_to_str.h), [gcode_to_command.cpp](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/src/gcode/gcode_to_command.cpp)
- Just Solve: [MakerBot instruction file](http://fileformats.archiveteam.org/wiki/MakerBot_instruction_file), [Thing file](http://fileformats.archiveteam.org/wiki/Thing_file)

## Samples

None recorded yet.

## Original software

- [MakerBot Print 4.10.1](https://www.makerbot.com/3d-printers/apps/makerbot-print/) (MakerBot, Windows and macOS): the maker's page still has both installers. Support ended in March 2022

It was not opened for this page.

## Related formats

- [MakerBot S3G and X3G toolpath](../m/makerbot-s3g-x3g.md), for the earlier printers
- The Thing file (`.thing`) of the MakerBot programs is a ZIP archive with several [STL (stereolithography)](../s/stl-stereolithography.md) models, says Just Solve. No description of its other contents was found.

## Technical specification

| Entry | Holds |
|---|---|
| `meta.json` | printer (`bot_type`), space taken up in mm, print time in seconds, length in mm and mass in g of the material, material, temperatures, kind of nozzle, version (`3.0.0`) |
| `print.jsontoolpath` | the path as JSON |
| `isometric_thumbnail_120x120.png` (also 320, 640) | pictures |
| `thumbnail_90x90.png` (also 140x106, 212x300, 960x1460) | pictures |
| `slicemetadata.json` | the settings of Cura |

The path is a list. Each item is an object with one member, `command`, and that has four members:

- `function`: what to do;
- `parameters`: the values;
- `metadata`: for `move`, the member `relative` says for each axis whether the value is a distance from the last point;
- `tags`: names such as `Infill`, `Inset`, `Raft`, `Travel Move`, `WALL_OUTER_0`.

| Function | Parameters |
|---|---|
| `move` | x, y, z, one value for each nozzle (a, b), feedrate |
| `change_toolhead` | index, and the position if there is one |
| `set_toolhead_temperature` | index, temperature in whole degrees |
| `wait_for_temperature` | index |
| `toggle_fan` | index, value (true or false) |
| `fan_duty` | index, value |
| `delay` | seconds |
| `comment` | comment; a new layer is a comment such as `Layer Section 3 (0)` |
| `pause` | none |

The feed rate is per second: the converter divides the value of the G-code, which is per minute, by 60.

## Open questions and notes

- This is what the maker's current slicer writes. Whether files of the first printers of the fifth generation have the same members was not checked.

## Sources

- [MakerbotWriter.py](https://github.com/Ultimaker/Cura/blob/8169ee22b0a4a6d7b9c740586c6d35ada726cca4/plugins/MakerbotWriter/MakerbotWriter.py)
- [mgjtp_json_to_command.cpp](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/src/miracle_jtp/mgjtp_json_to_command.cpp)
- [mgjtp_command_to_json.cpp](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/src/miracle_jtp/mgjtp_command_to_json.cpp)
- [names of commands and tags](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/include/dulcificum/miracle_jtp/mgjtp_mappings_json_key_to_str.h)
- [gcode_to_command.cpp](https://github.com/Ultimaker/synsepalum-dulcificum/blob/8cc0d07edb43a167ff863ecc6a0b08106b830267/src/gcode/gcode_to_command.cpp)
- [MakerBot instruction file](http://fileformats.archiveteam.org/wiki/MakerBot_instruction_file)
- [Thing file](http://fileformats.archiveteam.org/wiki/Thing_file)
