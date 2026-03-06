---
title: "useWidgetId"
url: "https://developers.figma.com/docs/widgets/api/properties/widget-usewidgetid/"
section: "widgets"
---

# useWidgetId

The `useWidgetId` hook gives you a way to reference the active widget node in event handlers like `onClick`. It returns a node `id` which can be used to retrieve and identify the active WidgetNode via the plugin API (eg. `figma.getNodeById`).

## Signature[​](#signature "Direct link to Signature")

### [useWidgetId](/docs/widgets/api/properties/widget-usewidgetid/)(): string

## Remarks[​](#remarks "Direct link to Remarks")

caution

Note that `figma.getNodeById` shouldn’t be called when rendering a widget (this will throw an error). Instead, this should be used inside event handlers where using the plugin API is allowed. See the [Rendering Code](/docs/widgets/how-widgets-run/#rendering-code) for more details.

### Usage Example[​](#usage-example "Direct link to Usage Example")

useWidgetId example

```
const { widget } = figmaconst { Text, useWidgetId } = widgetfunction UseWidgetIdExample() {  const widgetId = useWidgetId()  return (    <Text      onClick={() => {        const widgetNode = figma.getNodeById(widgetId) as WidgetNode;        const clonedWidget = widgetNode.clone();        // Position the cloned widget beside this widget        widgetNode.parent!.appendChild(clonedWidget);        clonedWidget.x = widgetNode.x + widgetNode.width + 50;        clonedWidget.y = widgetNode.y;      }}    >      Make a copy    </Text>  )}widget.register(UseWidgetIdExample)
```