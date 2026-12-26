---
title: "Release notes of {{PRODUCT_NAME}}"
summary: "Versions and merged changes of {{PRODUCT_NAME}} from the public repository: version 0.1.0 of 25 December 2026 and the changes since, each with its pull request."
slug: "release-notes"
status: "published"
---

This page lists the published versions and the merged changes of the product repository.

These facts were checked on {{date:2026-12-26}} against the public product repository [{{PRODUCT_REPO}}](ext:productRepo). Each fact names its source.

## Version 0.1.0

- Published on {{date:2026-12-25}}. Source: [release 0.1.0](ext:productRelease), [`docs/surum/0.1.0.md`](ext:productFile/docs/surum/0.1.0.md).
- It is the first installable version. There is no earlier version.
- The release page holds the package file and its checksum file, `SHA256SUMS`.
- The package {{SDK_PACKAGE}} is installed from the release file. It is not in the npm registry.

## Merged changes

- {{date:2026-12-26}}: After a full refund, payment can be taken again in the same month (ID-P350). [Pull request #402](ext:productPull/402)
- {{date:2026-12-26}}: The go-live readiness decision was recorded (IP-F06). [Pull request #394](ext:productPull/394)
- {{date:2026-12-25}}: The sign-in database can be restored to a chosen point in time (ID-P353). [Pull request #398](ext:productPull/398)
- {{date:2026-12-25}}: Restoring from an encrypted database dump was tried in isolation (ID-P354). [Pull request #397](ext:productPull/397)
- {{date:2026-12-25}}: The paid customer path was connected end to end in the panel (ID-P350). [Pull request #391](ext:productPull/391)
- {{date:2026-12-25}}: The data and support terms decision was recorded (IP-B38). [Pull request #387](ext:productPull/387)
- {{date:2026-12-25}}: An incident response rehearsal took place and was recorded (IP-B63). [Pull request #388](ext:productPull/388)
- {{date:2026-12-25}}: Load and recovery targets were recorded with measurements (IP-S01). [Pull request #385](ext:productPull/385)
- {{date:2026-12-25}}: The release of version 0.1.0 was recorded (IP-B31). [Pull request #393](ext:productPull/393)
- {{date:2026-12-25}}: The installable 0.1.0 package became reproducible (IP-B31). [Pull request #384](ext:productPull/384)
- {{date:2026-12-25}}: Facebook sign-in was tested against a real sign-in server (ID-P263). [Pull request #381](ext:productPull/381)
- {{date:2026-12-24}}: The admin panel requires a second step (ID-P227). [Pull request #369](ext:productPull/369)
- {{date:2026-12-24}}: An example shows how to move to a new phone with a recovery code (ID-P256). [Pull request #363](ext:productPull/363)
- {{date:2026-12-24}}: An old passkey can be removed after the server confirms it (ID-P298). [Pull request #341](ext:productPull/341)

## More fact sheets

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">What is {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Features of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technical specifications of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">How {{PRODUCT_NAME}} is built</a></li>
<li><a href="resource:facts-security">Security facts about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 and Okta compared</a></li>
<li><a href="resource:facts-faq">Questions and answers about {{PRODUCT_NAME}}</a></li>
</ul>
