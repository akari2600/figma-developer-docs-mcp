---
title: "Continuous Integration"
url: "https://developers.figma.com/docs/code-connect/ci-cd/"
section: "code-connect"
---

# Continuous Integration

The easiest way to get started using Code Connect is by using the CLI locally. However, once you have set up your first connected components, you can integrate Code Connect with your CI/CD environment to simplify maintenance and to ensure component connections are always up to date. Using GitHub actions, you can specify that you want to publish new files when any PR is merged to the main branch. We recommend only running this on pull requests that are relevant to Code Connect to minimize impact on other pull requests.

```
on:  push:    paths:      - src/components/**/*.figma.tsx    branches:      - mainjobs:  code-connect:    name: Code Connect    runs-on: ubuntu-latest    steps:      - run: npx figma connect publish --exit-on-unreadable-files
```