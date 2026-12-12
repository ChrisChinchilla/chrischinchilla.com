---
title: Parachute Backup for iCloud photos and files on macOS and iOS
publishDate: 2026-12-11T14:00:00.000Z
author: Chris Ward
categories:
  - tech
tags:
  - macOS
  - iOS
  - iCloud
  - Backup
  - Shortcuts
  - Parachute
summary: >-
  I like iCloud, but it can be slow, it can leave you unsure whether things synced, and it offers little manual control. Parachute Backup copies your iCloud photos and files to other destinations, so I tried it on macOS and iOS.
youtubeId: GHz75jmPrGk
image: /articles/parachute-chinchilla.png
---

I like using iCloud. It's convenient most of the time. But it's sometimes slow, you don't always know if things synced, and files can vanish with little you can do to configure or control it. I'd like my important photos and files somewhere else, in case things go wrong.

[Parachute Backup](https://parachuteapps.com/parachute) does that job. It isn't a new tool, but it has changed a lot recently on macOS and iOS, so I took another look.

## Backing up photos

Parachute backs up two things, your photos and your files. For photos, you choose what to include. I skipped Live Photos and RAW files, kept screenshots and edits, and many more options. You can also back up shared items only, which I did to keep my test fast.

This could be useful for my wife's iCloud library. A lot of photos there became broken and disconnected at some point, and they aren't on my computer. If I can get Parachute working on her machine, we might resurrect many of them. I haven't tried that yet.

## Choosing files

For files, you can choose from iCloud Drive and from app data. Many apps store things in iCloud, and you can't always see that data in iCloud Drive or System Settings.

I don't sync Desktop and Documents any more, so I picked a specific folder. The picker shows only what's visible in iCloud Drive. There's also an "other folders" option, which is broad, as it covers any other folder.

## Destination and schedule

I chose my archive drive as the destination and made a new folder on it. You can add multiple destinations. For the schedule I picked weekly. If you want to run the backups on a schedule then that's possible, and you need to make sure that Parachute runs on login.

Then you start the backup, and it doesn't take long. I opened the destination folder while it ran and watched the photos arrive, structured in folders.

I made a mistake here. I forgot to narrow down the folder selection, so Parachute copied far more than I intended. I stopped it, fixed the selection, and started again. It's a good reminder to check your selection before the first run.

## How it compares to Backblaze and Time Machine

I already back up with Backblaze and Time Machine. Backblaze lets you exclude iCloud Drive, and I don't, as far as I remember. But [Backblaze's documentation](https://www.backblaze.com/computer-backup/docs/en/back-up-icloud-drive) says it only backs up iCloud Drive files stored locally, so you need to turn off Optimize Mac Storage. Some users report it skips iCloud-managed folders even then.

Time Machine also only backs up what's stored locally. If Optimize Storage is on for iCloud Drive or Photos, anything offloaded to the cloud isn't in the backup. What you do get is the raw way iCloud stores things. For photos, that means you don't get individual photos.

That is probably the biggest use case for Parachute. You get the actual photos and files, not iCloud's internal structure. These are also full downloaded copies. Locally, iCloud sometimes holds only a placeholder that links to the cloud version.

Parachute handles this by downloading each item, copying it, then releasing it again if Optimize Storage is on. You need only a little more free space than your largest item.

## Shortcuts

Parachute has Shortcuts actions on macOS. They include getting the current backup, getting the last backup, starting one, and showing the history.

It works in the other direction too. You can trigger a shortcut from Parachute's event actions. I can imagine starting a backup when a drive connects, or pausing one while I record a video or stream.

## No versioned backups

Parachute doesn't keep versions. I duplicated a file, ran the backup again, and the destination had the duplicate alongside everything else. The history shows summaries, and it only copies what changed. My second run copied one item.

So you don't get the traditional backup model with deltas like Backblaze or Time Machine. I'd like versions, as that would be more useful than copy after copy. But the incremental copying makes it quick.

Parachute does have an optional mirror mode. When you delete something in iCloud, it moves to a Deleted folder at the destination instead of disappearing. You can keep those items forever, for 90 days (the default), for 30 days, or until the next backup. That isn't versioning, but it protects you from accidental deletions.

## The iOS app

The iOS app does much the same. You pick photo filters, then files. I chose the smaller photo backup for speed and backed up to the local device, as the destinations you can use on iPhone differ from macOS. It's a little slower, which isn't surprising, and it seems to run in the background. The output uses the same complex nested structure.

One caveat from the App Store release notes. On iOS and iPadOS 26.5 and later, viewing a photo changes its modification date, so Parachute backs it up again on the next run. The developer hasn't found a workaround yet.

The Shortcuts support is different. On iOS, the actions are available from the Shortcuts side, but Parachute can't trigger shortcuts itself the way the Mac app can.

## Should you use it?

If you want control over what matters in your iCloud life, Parachute is a good option. It's straightforward, it gives you real photos and files instead of iCloud's internal format, and Shortcuts support adds some useful automation on macOS. The lack of versioned backups is its main limit, so I'd use it alongside a tool like Backblaze or Time Machine, not instead of them.

The Mac app costs $4.99 (5,99 € in the German App Store) and needs macOS 15 or later. The iOS app is a separate purchase at $3.99 and needs iOS 18 or later. Both are one-time purchases.
