---
title: "Getting started with Code Connect CLI"
url: "https://developers.figma.com/docs/code-connect/quickstart-guide/"
section: "code-connect"
---

# Getting started with Code Connect CLI

In this section, we’ll get you started with Code Connect CLI so you can start seeing your code snippets in Dev Mode. We’ll walk through the following:

1.  [Install Code Connect CLI](#install-the-code-connect-command-line-tool)
2.  [Use the interactive setup](#use-the-interactive-setup)
3.  [Publish your first components](#publish-code-connect-files)
4.  [Understanding Code Connect files](#understand-code-connect-files)
5.  [Discuss next steps](#next-steps)

### Before you begin[​](#before-you-begin "Direct link to Before you begin")

To use this guide, you need a design system codebase that contains components, and a Figma design library (a Figma file that contains your root design system components).

To follow along with the guide, you can optionally use the Simple Design System (SDS) provided by Figma. If you’d like to use the SDS:

1.  Open the [Simple Design System community file](https://www.figma.com/community/file/1380235722331273046) in Figma and, when prompted, select **Make a copy**. The SDS community file contains the design system components.
2.  Clone the [sds repository](https://github.com/figma/sds). The repository contains the code components that you’ll connect to your copy of the SDS file.
3.  After cloning, update the URLs in in the `documentUrlSubstitutions` section of `figma.config.json` to point to your Figma file. You only need to change the the file key (e.g. `J0KLPKXiONDRssXD1AX9Oi`) in the URLs.

**Requirements**

To install and use Code Connect, you must do the following:

-   Install [Node.js 18 or newer](https://nodejs.org/en/download/package-manager)
-   [Generate a personal access token](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens) with the Code Connect scope set to **Write** and the File content scope set to **Read**.

**Code Connect CLI Platform Versions**

-   Web (including React and HTML)
    -   Code Connect: **[v1.4.1](https://github.com/figma/code-connect/releases)**
-   iOS
    -   Code Connect for SwiftUI: **[v1.4.1](https://github.com/figma/code-connect/releases)**
-   Jetpack Compose
    -   `com.figma.code.connect`: **[v1.2.9](https://plugins.gradle.org/plugin/com.figma.code.connect)**
    -   `code-connect-lib`: **[v1.1.3](https://central.sonatype.com/artifact/com.figma.code.connect/code-connect-lib/overview)**
    -   Kotlin: **v2.2.10**

### Set up dependencies (SwiftUI, Jetpack Compose)[​](#set-up-dependencies-swiftui-jetpack-compose "Direct link to Set up dependencies (SwiftUI, Jetpack Compose)")

To use Code Connect with SwiftUI and Jetpack Compose, you must also add Code Connect to your list of dependencies.

important

**Important:** These dependency steps are only for SwiftUI and Jetpack Compose. If you're getting started with other frameworks, you can [skip to the next section](#install-the-code-connect-command-line-tool).

**SwiftUI**

For SwiftUI, add Code Connect as a dependency in the initializer for your package, both for the project itself and for any relevant targets.

```
let package = Package(    name: "ExampleProject",    platforms: [...],    products: [...],    dependencies: [        .package(url: "https://github.com/figma/code-connect", from: "1.0.0"),    ],    targets: [      .target(         name: "ExampleTarget",         dependencies: [               .product(name: "Figma", package: "code-connect")         ]      )    ])
```

**Jetpack Compose**

For Jetpack Compose, update your `build.gradle.kts` file to include the Code Connect plugin, and add Code Connect as a dependency.

```
plugins {    ...,    id("com.figma.code.connect") version "1.+"}...dependencies {    ...,    implementation("com.figma.code.connect:code-connect-lib:1.+")}
```

### Install the Code Connect command line tool[​](#install-the-code-connect-command-line-tool "Direct link to Install the Code Connect command line tool")

To use Code Connect, you first need to install the Code Connect command line tool. The command line tool lets you connect, publish, and unpublish your components. It also provides a setup wizard to ease getting started, and an AI mapping tool if your plan includes Figma’s AI tools.

The easiest way to install the command line tool is with Node Package Manager (`npm`). To install the command line tool, use:

```
npm install --global @figma/code-connect@latest
```

### Privacy and Code Connect[​](#privacy-and-code-connect "Direct link to Privacy and Code Connect")

Figma only collects the minimum data needed to enable Code Connect in the interface. When you run `figma connect` using the Code Connect command-line interface, Figma gets the following data:

-   The paths for components that are added
-   The repository URL where the Code Connect components are implemented
-   The properties and code in the .figma files

Figma logs only basic events for understanding Code Connect usage: when components are published or unpublished, and calls to get Figma data when using the command-line interface.

For more information about Figma's approach to privacy, see Figma's [Privacy Policy](https://www.figma.com/legal/privacy/).

### Use the interactive setup[​](#use-the-interactive-setup "Direct link to Use the interactive setup")

important

**Important:** The interactive setup provided by Code Connect cannot be used with HTML components. HTML code components must be manually mapped to your design system components.

To help scaffold out your Code Connect files quickly, the Code Connect command line tool includes an interactive setup. The interactive setup walks you through the steps needed to connect your React components to the components in your design system.

To use the interactive setup:

1.  In the root of your repository, run the following command using your personal access token:

```
npx figma connect --token=PERSONAL_ACCESS_TOKEN
```

Where `PERSONAL_ACCESS_TOKEN` is your [Figma personal access token](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens).

note

**Note:** Optionally, you can use the `FIGMA_ACCESS_TOKEN` environment variable to pass your personal access token to the Code Connect command line tool. When using the env variable, you do not have to include `--token`.

The interactive setup appears in your terminal.

![Example of the Code Connect interactive setup running in the terminal](/assets/images/code-connect-interactive-setup-444b803d4dcde0f24cffe20b27dd9393.png)

2.  The interactive setup prompts you to set the **top-level directory** for your code components. Enter the directory that contains your components relative to the root of your codebase. For example, `./src/ui`.

If you’re using the [sds repository](https://github.com/figma/sds), the top-level directories are already configured in the repository’s `figma.config.json` file and the interactive setup skips this step.

3.  When prompted for the **URL for your design system library,** type the URL for the Figma file that contains your components. You must use the file that contains the root components for your design system, rather than a file that only contains component instances. For example, `https://www.figma.com/design/Z10uUjzFkYk06z50swsGzY`.
    
4.  When asked if you want to create a `figma.config.json` file, press Enter to create the file. We’ll discuss the function and content of the file later in this guide.
    

If you’re using the [sds repository](https://github.com/figma/sds) or you’ve already created a config file, then the interactive setup skips this step.

5.  The interactive setup is ready to start mapping properties between your Figma file and the components in your repository. To use the default method of prop mapping, press Enter.

If your plan includes Figma’s AI features, you can optionally select **Use AI for prop mapping**. Using that method, Figma will intelligently build the prop mappings for you.

important

**Important:**

-   AI prop mapping is only available for React components
-   AI must be enabled in your team or organization’s Figma settings
-   We do not store or use any of the data collected for AI training purposes

Using the method you selected, the interactive setup does its best to match Figma components from the file you provided with a corresponding code component:

![Example of using the terminal to edit component prop mappings](/assets/images/code-connect-map-components-0c84c83f12ba27e158e354a608dcd4ee.png)

The list in the terminal shows the Figma components and the corresponding code component that the tool identified as a match. For each match, the tool will create a separate Code Connect file.

To edit the links, use the arrow keys to move up and down the list. Press enter to select a component, and then you can navigate a list of available code components to find a match. The list can be filtered by typing. You can also enter `none` to remove the component from the list.

When you’re ready to continue, press **esc**.

6.  The interactive setup prompts you to specify where you want the Code Connect files to be created. By default, the files will be created in the same directories as your code components. We recommend that you create a `figma` directory for the Code Connect files. For example, `./src/figma`.
    
7.  The interactive setup asks you to confirm the operation. To create the Code Connect mappings, select **Create files**. Optionally, you can continue to edit the mappings, or exit the operation before creating any files.
    

When the interactive setup finishes, you can view the files that were created in the directory you specified, or using the list of files returned by the interactive setup.

The Code Connect files are created and the properties for your Figma components and code components are mapped. However, the matching code snippets aren't visible in [Dev Mode](https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode#01H8CR3K6VVXBF50T5ZD7DKNBR) yet. To make the code snippets visible, you need to publish the Code Connect files.

### Publish Code Connect files[​](#publish-code-connect-files "Direct link to Publish Code Connect files")

To view the Code Connect snippets for your components in Dev Mode, you need to publish the files first:

1.  In the root of your repository, run the following command using your personal access token:

```
npx figma connect publish --token=PERSONAL_ACCESS_TOKEN
```

Where `PERSONAL_ACCESS_TOKEN` is the access token for the Figma API that you generated.

note

**Note:** Optionally, you can use the `FIGMA_ACCESS_TOKEN` environment variable to pass your personal access token to the Code Connect command line tool. When using the env variable, you do not have to include `--token`.

note

**Note:** If the commands errors with a code `403`, it's likely because you didn't update the urls in `figma.config.json`

The tool publishes your Code Connect files, returning a list of component names and URLs to the corresponding nodes.

2.  To view the mapped components in Figma, click the links in the list after you publish. The links bring you to the corresponding components in your design system Figma file.
    
3.  In the toolbar, click ![](data:image/png;base64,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) **Dev Mode**. The code snippet from Code Connect appears in the Inspect panel in the right sidebar.
    

![Example that shows the code snippet at the top of the Inspect panel](/assets/images/code-connect-code-snippet-3fc471f3bd6dc2872814f290705f0356.png)

### Unpublish Code Connect files[​](#unpublish-code-connect-files "Direct link to Unpublish Code Connect files")

If there are any issues with your mappings or you need to detach a component for any reason, you can unpublish a Code Connect file. To unpublish a file, use:

```
npx figma connect unpublish --node=NODE_URL --label=LABEL
```

Where `NODE_URL` is the URL of a specific node in your design system file, and [`label`](/docs/code-connect/api/config-file/#label) is the type to unpublish, e.g. "React" or "Vue".

important

**Important:** If you don’t specify a node URL, Code Connect will unpublish all of your components defined in your Code Connect files directory. If you ever have questions about other configurations that can be run, use the `--help` flag to list all the available flags.

## Understand Code Connect files[​](#understand-code-connect-files "Direct link to Understand Code Connect files")

After running the interactive setup, you’ll have a series of files named the following way:

```
component-name.figma.{tsx|kt|swift} (depending on framework)
```

Where:

-   `component-name` matches the name of the corresponding component in your codebase.
-   `figma` indicates that the file is a Code Connect file.
-   `tsx`, `kt`, or `swift` extension matches the framework used for the components. For example, if your codebase consists of React components, your Code Connect files use `tsx`.

If you didn’t set a directory for the files created by the interactive setup, your Code Connect files are located in alongside their matching components.

Here’s an example of a Code Connect file for a React component:

```
import React from "react"import { Button } from "../ui/primitives/Button/Button"import figma from "@figma/code-connect"/** * -- This file was auto-generated by Code Connect -- * `props` includes a mapping from Figma properties and variants to * suggested values. You should update this to match the props of your * code component, and update the `example` function to return the * code example you'd like to see in Figma */figma.connect(  Button,  "https://www.figma.com/design/Z1bRs3WFkOz26z5bzwtBbA?node-id=65%3A5",  {    props: {      hasIconStart: figma.boolean("Has Icon Start"),      iconStart: figma.instance("Icon Start"),      hasIconEnd: figma.boolean("Has Icon End"),      iconEnd: figma.instance("Icon End"),      label: figma.string("Label"),      variant: figma.enum("Variant", {        Primary: "primary",        Neutral: "neutral",        Subtle: "subtle",      }),      // No matching props could be found for these Figma properties:      // "state": figma.enum('State', {      //   "Default": "default",      //   "Hover": "hover",      //   "Disabled": "disabled"      // }),      // "size": figma.enum('Size', {      //   "Medium": "medium",      //   "Small": "small"      // })    },    example: (props) => <Button />,  },)
```

This file was created by the interactive setup, using your choice for property mapping. The file includes the following sections:

### Imports[​](#imports "Direct link to Imports")

At the top of the file is an `import` statement for Code Connect. The way Code Connect is imported in the file is based on the framework.

-   **React**
    
    ```
    import figma from “@figma/code-connect”
    ```
    
-   **SwiftUI**
    
    `import Figma`
    
-   **Jetpack Compose**
    
    `import com.figma.code.connect.FigmaConnect`
    
-   **HTML/Web Components**
    
    `import { html } from “@figma/code-connect/html”`
    

The `import` statement lets the Code Connect API be used in the rest of the file. You also will want to import any of the component code to use in your examples later on.

This section may also include other import statements that are needed for your framework, such as `import React from "react"` for React.

### figma.connect[​](#figmaconnect "Direct link to figma.connect")

The component in a Code Connect file is described using the `figma.connect` method. The method takes three arguments: the component imported from your codebase, the URL to the corresponding node in your design system file, and an object that defines the component’s properties and a usage example.

-   `props` is an object that maps properties in your Figma file to properties of the component in your codebase. When you use the interactive setup, if there’s a property in your Figma file that isn’t included in your code component, Code Connect adds comments that describe the missing property. The mappings also describe the value types, such as `figma.string` and `figma.boolean`.
    
    note
    
    **Note:** Typically, when you see missing properties, it means that your code is either structured slightly differently or the properties have different names. Either way, it’s good to review these unmapped properties to see if they should be accounted for.
    
-   `example` defines how the corresponding code snippet is shown in Dev Mode. By default, the Code Connect files created by the interactive setup use your code component and the mapped props as the example.
    

## Next Steps[​](#next-steps "Direct link to Next Steps")

Now that you’ve created your Code Connect files and you’re showing code snippets in Dev Mode, you’re ready for the next steps. Here are some things to try:

-   Connect additional frameworks to your Design System Libraries (e.g. React for web and iOS for mobile)
-   Build more complex property mappings (e.g. Create nested or shared properties)
-   Install the VS Code extension to retrieve code connected components in your IDE