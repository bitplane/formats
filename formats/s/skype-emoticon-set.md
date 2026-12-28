---
id: skype-emoticon-set
name: "Skype emoticon set"
also_known_as: []
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["skypeemoticonset"]
mime_types: []
platforms: []
developers: ["Skype"]
first_released: "<=2010"
date_basis: "sourced limit: the date of a collection of sets on GitHub"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "platform", "original software"]
---

# Skype emoticon set

A set of small faces for the chat program Skype. It is a folder with pictures and a list that says which signs bring up which picture. The name of the folder ends in `.SkypeEmoticonset`.

## How to recognise it

A folder, not a single file. It holds pictures and a property list named `Emoticons.plist`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| any picture viewer | the pictures are ordinary files |
| any text editor | the list is XML |

## Documentation

- [Our-Skype-Emoticons: `Emoticons.plist`](https://github.com/niko/Our-Skype-Emoticons/blob/8a157e7aafd451f7314e50e7123b50ad38597732/Emoticons.SkypeEmoticonset/Emoticons.plist): the list of one set

## Samples

- [Our-Skype-Emoticons](https://github.com/niko/Our-Skype-Emoticons/tree/8a157e7aafd451f7314e50e7123b50ad38597732): three sets, one of them animated

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Seen in the list of one set. The property list has a dictionary `Emoticons`. Its keys are the names of the picture files, for example `emoticon-0100-smile.png`. Each has:

| Key | Contents |
|---|---|
| `ID` | a short name, `smile` |
| `Name` | the name shown, `Smiley` |
| `Equivalents` | the signs that stand for it, such as `:)` and `(smile)` |

## Open questions and notes

None recorded yet.

## Sources

- [Our-Skype-Emoticons: `Emoticons.plist`](https://github.com/niko/Our-Skype-Emoticons/blob/8a157e7aafd451f7314e50e7123b50ad38597732/Emoticons.SkypeEmoticonset/Emoticons.plist)
