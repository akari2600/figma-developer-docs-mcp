---
title: "Text Editing"
url: "https://developers.figma.com/docs/widgets/text-editing/"
section: "widgets"
---

# Text Editing

## `<Input />` component[​](#input--component "Direct link to input--component")

To allow users to exit text directly in your widget, use the [`Input`](/docs/widgets/api/component-Input/) component.

The Input component provides an [`onTextEditEnd`](/docs/widgets/api/component-Input/#ontexteditend) callback that fires when the user blurs the Input component.

caution

⚠️ [`onTextEditEnd`](/docs/widgets/api/component-Input/#ontexteditend) does not fire on every key stroke.

The Input component also allows you to specify and style:

-   The text itself
-   A placeholder (via [`placeholderProps`](/docs/widgets/api/component-Input/#placeholderprops))
-   A wrapping frame (via [`inputFrameProps`](/docs/widgets/api/component-Input/#inputframeprops))

## Example[​](#example "Direct link to Example")

Typically, you will use a synced variable (eg. [`useSyncedState`](/docs/widgets/api/properties/widget-usesyncedstate/) or [`useSyncedMap`](/docs/widgets/api/properties/widget-usesyncedmap/)) to store text displayed by the Input component which is specified via its [`value`](/docs/widgets/api/component-Input/#value) prop. In the [`onTextEditEnd`](/docs/widgets/api/component-Input/#ontexteditend) callback, you can then update the synced variable accordingly.

Here is an example widget that uses the `Input` component.

![Example input component](https://static.figma.com/uploads/52546777ad3920192e1e9f468f3c66b130ed6891)

Example

```
const { widget } = figmaconst { useSyncedState, AutoLayout, Input } = widgetfunction InputWidget() {  const [text, setText] = useSyncedState("text", "")  return (    <Input      value={text}      placeholder="Type name"      onTextEditEnd={(e) => {        setText(e.characters);      }}      fontSize={64}      fill="#7f1d1d"      width={500}      inputFrameProps={{        fill: "#fee2e2",        stroke: "#b91c1c",        cornerRadius: 16,        padding: 20,      }}      inputBehavior="wrap"    />  )}widget.register(InputWidget)
```