---
title: Openly
image: https://pub-64929e18c23f44348607366a98f796bc.r2.dev/software/openly-vale-style.webp
image_alt: Openly flags four issues in sample text, including a suggestion to replace “click” with “select”.
github_repo: ChrisChinchilla/Openly
platform: 'Vale on macOS, Windows, and Linux'
requirements: 'Vale installed and configured'
role: 'Creator'
availability: 'Available on GitHub; work in progress'
software_type: 'SoftwareSourceCode'
operating_system: ['macOS', 'Windows', 'Linux']
project_label: 'View Openly on GitHub'
license_name: 'MIT'
license_url: 'https://github.com/ChrisChinchilla/Openly/blob/main/LICENSE'
summary: A Vale linter style I created that aims to replicate Grammarly's checks in an open-source, privacy-friendly way.
project_url: https://github.com/ChrisChinchilla/Openly
tags:
  - Vale
  - Software
modifiedDate: 2026-11-08
---

[Openly](https://github.com/ChrisChinchilla/Openly) is a [Vale](https://vale.sh) linter style that attempts to emulate features of the commercial, closed-source Grammarly, running entirely locally through Vale instead of sending your writing to a third-party service.

It's distributed as a [Vale package](https://vale.sh/docs/keys/packages) - point your `.vale.ini` at the latest release, add `Openly` to `BasedOnStyles`, and run `vale sync`. It's still a work in progress, and the project welcomes contributions.
