---
title: "importVariableByKeyAsync"
url: "https://developers.figma.com/docs/plugins/api/properties/figma-variables-importvariablebykeyasync/"
section: "plugins"
---

# importVariableByKeyAsync

Loads a variable from the team library. Promise is rejected if there is no published variable with that key or if the request fails.

## Signature[​](#signature "Direct link to Signature")

### importVariableByKeyAsync(key: string): Promise<[Variable](/docs/plugins/api/Variable/)\>

## Parameters[​](#parameters "Direct link to Parameters")

### key[​](#key "Direct link to key")

the key of the variable to import.