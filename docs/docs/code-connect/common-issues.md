---
title: "Common issues"
url: "https://developers.figma.com/docs/code-connect/common-issues/"
section: "code-connect"
---

# Common issues

## Common issues[​](#common-issues "Direct link to Common issues")

### Connectivity issues due to proxies or network security software[​](#connectivity-issues-due-to-proxies-or-network-security-software "Direct link to Connectivity issues due to proxies or network security software")

Some proxies or network security software can prevent Code Connect from communicating with Figma's servers. If you encounter issues, you may need to explicitly allow connections to `https://api.figma.com/`. If you have any feedback, please createa a [GitHub issue](https://github.com/figma/code-connect/issues/new/choose).

### 413 errors due to too large uploads[​](#413-errors-due-to-too-large-uploads "Direct link to 413 errors due to too large uploads")

Please rerun with the `--batch-size` parameter. This will upload the Code Connect in batches of documents of batch\_size length. We suggest starting with 50 and decreasing until converging on a size that works for your Code Connect.