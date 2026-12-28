---
id: protobot-robot
name: "Protobot robot (PBB)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["pbb"]
mime_types: []
platforms: ["Windows"]
developers: ["Dave Gershman"]
first_released: "<=2022"
date_basis: "sourced limit: the [source code](https://github.com/davegersh/Protobot/tree/0eda2d170710104449dd24ccbc3f6f7613177dc6) is that of Beta 1.3.1 of July 2022; work began in May 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Protobot robot (PBB)

A robot built from VEX V5 parts in Protobot, a 3D building program for robotics teams.

## How to recognise it

A save file is an object written by the .NET class `BinaryFormatter`. The ending `.pbb` comes from lists of file endings; it was not found in the source code, where a settings file has `.Build`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Protobot](https://github.com/davegersh/Protobot/tree/0eda2d170710104449dd24ccbc3f6f7613177dc6) (C#, source open) | the program itself |
| [Protobot Rebuilt](https://github.com/BreadSoup/Protobot-Rebuilt/tree/59550c8cc11ef720697d3eaf2b09c8c823b00995) (C#, source open) | its successor by others; whether it still reads old files was not checked |

## Documentation

- [Source code of Protobot](https://github.com/davegersh/Protobot/tree/0eda2d170710104449dd24ccbc3f6f7613177dc6): `WindowsBuildHandler.cs` writes and reads the file

## Samples

None recorded yet.

## Original software

- [Protobot Beta 1.3.1](https://github.com/Protobot-builder/Protobot-Windows/releases/download/b1.3.1/Protobot.Beta.1.3.1.zip) for Windows, from its makers

## Related formats

None known.

## Technical specification

The object holds the name of the robot, the file name, the parts, the camera, the time of the last change and the version. Each part has its place, its turning, its states and the number of the part.

## Open questions and notes

None recorded yet.

## Sources

- [Source code of Protobot](https://github.com/davegersh/Protobot/tree/0eda2d170710104449dd24ccbc3f6f7613177dc6)
