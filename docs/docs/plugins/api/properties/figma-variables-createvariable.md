---
title: "createVariable"
url: "https://developers.figma.com/docs/plugins/api/properties/figma-variables-createvariable/"
section: "plugins"
---

# createVariable

Creates a variable with a given name and resolved type inside a collection.

## Signature[​](#signature "Direct link to Signature")

### createVariable(name: string, collection: [VariableCollection](/docs/plugins/api/VariableCollection/), resolvedType: [VariableResolvedDataType](/docs/plugins/api/VariableResolvedDataType/)): [Variable](/docs/plugins/api/Variable/)

## Parameters[​](#parameters "Direct link to Parameters")

### name[​](#name "Direct link to name")

The name of the newly created variable

### collection[​](#collection "Direct link to collection")

A variable collection. Make sure to pass a collection object here; passing a collection ID is deprecated.

### resolvedType[​](#resolvedtype "Direct link to resolvedType")

The resolved type of this variable