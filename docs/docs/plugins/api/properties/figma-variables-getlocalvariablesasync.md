---
title: "getLocalVariablesAsync"
url: "https://developers.figma.com/docs/plugins/api/properties/figma-variables-getlocalvariablesasync/"
section: "plugins"
---

# getLocalVariablesAsync

Returns all local variables in the current file, optionally filtering by resolved type.

## Signature[​](#signature "Direct link to Signature")

### getLocalVariablesAsync(type?: [VariableResolvedDataType](/docs/plugins/api/VariableResolvedDataType/)): Promise<[Variable](/docs/plugins/api/Variable/)\[\]>

## Parameters[​](#parameters "Direct link to Parameters")

### type[​](#type "Direct link to type")

Filters the returned variables to only be of the given resolved type.