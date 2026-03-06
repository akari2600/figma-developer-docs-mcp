---
title: "<Line />"
url: "https://developers.figma.com/docs/widgets/api/component-Line/"
section: "widgets"
---

# <Line />

A basic line component.

### length?: [Size](/docs/widgets/api/type-Size/#size)

The length of the line.

* * *

### strokeCap?: [StrokeCap](/docs/widgets/api/type-StrokeCap/#stroke-cap)

The decoration applied to the line endpoints.

* * *

### stroke?: HexCode | [Color](/docs/widgets/api/type-Color/#color) | [SolidPaint](/docs/widgets/api/type-SolidPaint/#solid-paint) | [GradientPaint](/docs/widgets/api/type-GradientPaint/#gradient-paint) | ([SolidPaint](/docs/widgets/api/type-SolidPaint/#solid-paint) | [GradientPaint](/docs/widgets/api/type-GradientPaint/#gradient-paint))\[\]

The paints used to fill the area of the node's stroke.

* * *

### strokeWidth?: number

The thickness of the stroke, in pixels. This value must be non-negative and can be fractional.

* * *

### rotation?: number

The rotation of the node in degrees. Expects values from -180 to 180.

The rotation is with respect to the top-left of the object. Therefore, it is independent from the position of the object.

* * *

## `BaseProps`[​](#baseprops "Direct link to baseprops")

### name?: string

The name of the component. This is useful to specify a data-layer attribute to make things more debuggable when you inspect the sublayers of your widget.

* * *

### hidden?: boolean

Toggles whether to show the component.

* * *

### onClick?: (event: [WidgetClickEvent](/docs/widgets/api/type-WidgetClickEvent/#widget-click-event)) => Promise<any> | void

Attach a click handler on the given node. If the given function is async or returns a promise, the widget is only terminated when the async function has completed and the promise has been resolved. The click handler is also passed a [`WidgetClickEvent`](/docs/widgets/api/type-WidgetClickEvent/) object that contains additional information about the click.

See also: [Handling User Events](/docs/widgets/handling-user-events/).

* * *

### key?: string | number

The key of the component.

* * *

### hoverStyle?: [HoverStyle](/docs/widgets/api/type-HoverStyle/#hover-style)

The style to be applied when the mouse is hovering over the component.

* * *

### tooltip?: string

The tooltip that is shown to the user when hovering over the component.

* * *

### positioning?: 'auto' | 'absolute'

This value is ignored unless the node is a direct child of an AutoLayout frame.

value

description

'auto'

Layout this node according to auto-layout rules.

'absolute'

Take this node out of the auto-layout flow, while still nesting it inside the auto-layout frame. This allows explicitly setting `x`, `y`, `width`, and `height`.

* * *

### `BlendProps`[​](#blendprops "Direct link to blendprops")

### blendMode?: [BlendMode](/docs/widgets/api/type-BlendMode/#blend-mode)

The blendMode of the component.

* * *

### opacity?: number

The opacity of the component.

* * *

### effect?: [Effect](/docs/widgets/api/type-Effect/#effect) | [Effect](/docs/widgets/api/type-Effect/#effect)\[\]

The effect of the component.

* * *

### `ConstraintProps`[​](#constraintprops "Direct link to constraintprops")

### x?: number | [HorizontalConstraint](/docs/widgets/api/type-Constraint/#horizontal-constraint)

The x position of the node.

This value is ignored if the node is a child of an AutoLayout frame and has positioning set to 'auto'.

* * *

### y?: number | [VerticalConstraint](/docs/widgets/api/type-Constraint/#vertical-constraint)

The y position of the node.

This value is ignored if the node is a child of an AutoLayout frame and has positioning set to 'auto'.

* * *

## Default Props[​](#default-props "Direct link to Default Props")

Prop

Default

`name`

`""`

`hidden`

`false`

`stroke`

`#000000`

`strokeWidth`

`1`

`length`

`100`

`x`

`0`

`y`

`0`

`blendMode`

`"pass-through"`

`opacity`

`1`

`fill`

`[]`

`effect`

`[]`