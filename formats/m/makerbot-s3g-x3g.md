---
id: makerbot-s3g-x3g
name: "MakerBot S3G and X3G toolpath"
also_known_as: ["s3g", "x3g", "Sanguino3 G-code"]
kinds: ["3D model or scene"]
extensions: ["s3g", "x3g"]
mime_types: []
platforms: []
developers: ["MakerBot Industries"]
first_released: "<=2012"
date_basis: "sourced limit: the first version of the description in the maker's repository is of September 2012"
registry_ids:
  just_solve: "S3G"
  pronom: []
  wikidata: ["Q77046081"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# MakerBot S3G and X3G toolpath

A list of machine commands for the early MakerBot 3D printers: Cupcake, Thing-O-Matic and Replicator. The commands are those that a computer sends over the serial line; written one after the other into a file on an SD card, they let the printer work alone. The file holds the path of the nozzle in motor steps, not the shape of the part.

## How to recognise it

There is no signature. The first byte is a command number, for a host command 131 or higher. A file that begins with 157 states its version; the maker's text gives this as the first command of an X3G print.

## Versions and variants

| Name | Difference |
|---|---|
| S3G | the earlier set of commands |
| X3G | from firmware 7.0 on; adds commands 155 and 157 and is said to replace S3G |

## What opens it

| Program | What it does |
|---|---|
| GPX | open-source converter from G-code to X3G |
| makerbot_driver | MakerBot's own Python code; reads and writes S3G files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [S3G protocol, MakerBot](https://github.com/makerbot/s3g/blob/d7991b8ba85502222c99852a6bb29c68d2dd63ef/doc/s3gProtocol.md): all commands and their fields
- [FileReader.py](https://github.com/makerbot/s3g/blob/d7991b8ba85502222c99852a6bb29c68d2dd63ef/makerbot_driver/FileReader/FileReader.py) and [constants.py](https://github.com/makerbot/s3g/blob/d7991b8ba85502222c99852a6bb29c68d2dd63ef/makerbot_driver/FileReader/constants.py): the maker's reader for files
- [gpx.c of GPX](https://github.com/markwal/GPX/blob/d0058393315904fd4526f23b540bb2de5680515a/src/gpx/gpx.c): writer for X3G
- [S3G, Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/S3G)
- [X3G, Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/X3G)

## Samples

- [`benchmark.s3g`](https://github.com/makerbot/s3g/blob/d7991b8ba85502222c99852a6bb29c68d2dd63ef/examples/benchmark.s3g) in the repository of the maker

## Original software

- ReplicatorG 0040 (MakerBot, November 2012), the maker's early program for its printers: [Windows](https://storage.googleapis.com/google-code-archive-downloads/v2/code.google.com/replicatorg/ReplicatorG-0040-Installer.exe), [macOS](https://storage.googleapis.com/google-code-archive-downloads/v2/code.google.com/replicatorg/ReplicatorG-0040-Installer.dmg), [Linux](https://storage.googleapis.com/google-code-archive-downloads/v2/code.google.com/replicatorg/replicatorg-0040-linux.tgz). The [list of downloads](https://code.google.com/archive/p/replicatorg/downloads) has the older versions
- [ReplicatorG, source code](https://github.com/makerbot/ReplicatorG/tree/d6f2b07785a5a5f1e172fb87cb4303b17c575d5d) (state of April 2013)
- [MakerBot Print 4.10.1](https://www.makerbot.com/3d-printers/apps/makerbot-print/) (Windows and macOS): the maker's later program; whether it writes X3G wasn't checked

None of them was opened for this page.

## Related formats

- [SparkMaker print file](../s/sparkmaker-wow.md): a print file of a resin printer, with images
- [STL (stereolithography)](../s/stl-stereolithography.md): the usual form of the part before it is sliced
- [MakerBot instruction file](../m/makerbot-instruction-file.md): the later format of the same maker
- [G-code (3D printing)](../g/g-code-3d-printing.md): the usual text form

## Technical specification

A file is a plain sequence of commands: one byte with the number, then the fields of that command. On the serial line each command also has a start byte 0xD5, a length and a checksum; in a file these are left out. There is no length in a file, so a reader has to know the size of every command. Numbers are little-endian. X, Y, Z, A and B are the axes, A and B being the extruders; positions count motor steps.

| Command | Fields |
|---|---|
| 131, 132 | find the lowest or highest end of axes: axes (1 byte), microseconds per step (4), timeout in seconds (2) |
| 133 | wait: milliseconds (4) |
| 134 | change tool: tool (1) |
| 135, 141 | wait for tool or platform: tool (1), delay between questions in ms (2), timeout in seconds (2) |
| 136 | command to a tool: tool (1), command (1), length n (1), n bytes |
| 137 | motors on or off: axes in bits 0 to 4, bit 7 set for on (1) |
| 139 | move to: X, Y, Z, A, B (4 each, signed), microseconds per step (4) |
| 140 | set the position: X, Y, Z, A, B (4 each, signed) |
| 142 | move to: X, Y, Z, A, B (4 each, signed), duration in microseconds (4), axes that are relative (1) |
| 143, 144 | store or recall home positions: axes (1) |
| 153 | start of the build: reserved (4), name in ASCII, ended by a zero byte |
| 154 | end of the build: reserved (1) |
| 155 | move to, X3G: X, Y, Z, A, B (4 each, signed), rate in steps per second (4), axes that are relative (1), length of the move in mm as a float (4), rate in mm per second times 64 (2) |
| 157 | version of the stream: high byte, low byte, reserved (1 and 4), kind of printer (2), reserved (11) |

The bits of an axes byte are X, Y, Z, A and B from the lowest up. The kind of printer is 0xD314 for the Replicator and 0xB015 for the Replicator 2. The other commands, for sound, lights, buttons and messages, are in the maker's text.

## Open questions and notes

The wiki pages say that these files hold G-code. That is not so: G-code is the text from which they are made. GPX has a writer for command 157, but it is switched off in the source that was read, so files without this command must be expected. The maker's reader takes the last field of command 155 as a signed number, the text as an unsigned one.

## Sources

- [S3G protocol, MakerBot](https://github.com/makerbot/s3g/blob/d7991b8ba85502222c99852a6bb29c68d2dd63ef/doc/s3gProtocol.md)
- [FileReader.py](https://github.com/makerbot/s3g/blob/d7991b8ba85502222c99852a6bb29c68d2dd63ef/makerbot_driver/FileReader/FileReader.py)
- [constants.py](https://github.com/makerbot/s3g/blob/d7991b8ba85502222c99852a6bb29c68d2dd63ef/makerbot_driver/FileReader/constants.py)
- [gpx.c of GPX](https://github.com/markwal/GPX/blob/d0058393315904fd4526f23b540bb2de5680515a/src/gpx/gpx.c)
- [S3G, Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/S3G)
- [X3G, Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/X3G)
