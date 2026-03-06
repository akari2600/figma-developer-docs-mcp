---
title: "register"
url: "https://developers.figma.com/docs/widgets/api/properties/widget-register/"
section: "widgets"
---

# register

Used to register your widget. **This is the main entry point to widgets.**

This function expects a widget function that describes the widget and returns a Figma element (eg. one of the components AutoLayout, Frame, Text etc).

## Signature[​](#signature "Direct link to Signature")

### [register](/docs/widgets/api/properties/widget-register/)(component: FunctionalWidget<any>): void

## Remarks[​](#remarks "Direct link to Remarks")

The provided function will be called any time a widget is inserted and anytime the widget’s state is updated.

caution

The `widget.register` function should only be called once when the `manifest.main` file runs.

### Usage Example[​](#usage-example "Direct link to Usage Example")

First widget

```
const { widget } = figmaconst { Text } = widgetfunction MyFirstWidget() {  return <Text>Hello Widget</Text>}widget.register(MyFirstWidget)
```