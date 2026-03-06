---
title: "getVariableCollectionByIdAsync"
url: "https://developers.figma.com/docs/plugins/api/properties/figma-variables-getvariablecollectionbyidasync/"
section: "plugins"
---

# getVariableCollectionByIdAsync

Finds a variable collection by ID. If not found or the provided ID is invalid, returns a promise containing `null`.

## Signature[​](#signature "Direct link to Signature")

### getVariableCollectionByIdAsync(id: string): Promise<[VariableCollection](/docs/plugins/api/VariableCollection/) | null>

## Parameters[​](#parameters "Direct link to Parameters")

### id[​](#id "Direct link to id")

The variable collection ID to search for, which represents a unique identifier for the variable collection.