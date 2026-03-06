---
title: "createCanvasRow"
url: "https://developers.figma.com/docs/plugins/api/properties/figma-createcanvasrow/"
section: "plugins"
---

# createCanvasRow

Creates a new row in the canvas grid at the specified index.

info

This API is only available in Figma Slides and Figma Buzz

## Signature[​](#signature "Direct link to Signature")

### [createCanvasRow](/docs/plugins/api/properties/figma-createcanvasrow/)(rowIndex?: number): [SceneNode](/docs/plugins/api/nodes/#scene-node)

## Parameters[​](#parameters "Direct link to Parameters")

### rowIndex[​](#rowindex "Direct link to rowIndex")

The index where to insert the new row (optional)

## Remarks[​](#remarks "Direct link to Remarks")

If no row index is provided, the row will be added at the end of the grid.