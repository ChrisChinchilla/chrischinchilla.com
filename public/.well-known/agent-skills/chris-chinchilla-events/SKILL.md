---
name: chris-chinchilla-events
description: Find Chris Chinchilla's upcoming and past events, including conference talks, meetups he organises, games he runs as a GM, and events he attends, with dates, venues, slides and recordings. Use when a user asks where Chris is speaking next, whether he will be at an event, what talks he has given on a topic, or wants his events in their calendar.
---

# Chris Chinchilla's events and talks

## Sources

| You need | Fetch |
| --- | --- |
| Upcoming events as a calendar | `https://chrischinchilla.com/events.ics` (iCalendar). It only contains events that haven't started yet. Users can subscribe to it in their calendar app. |
| Every event, newest first, with details | `https://chrischinchilla.com/events.md` (also `/events/llms.txt`) |
| Structured data for filtering | `https://chrischinchilla.com/api/content/events.json` |

Events have no individual pages. Each one appears in full in `events.md`.

## Reading an entry

Each event in `events.md` is a `##` heading with a list of fields, a short description and links:

- `type`: `speaking` (a talk or workshop he gives), `organizing` (an event or meetup he runs),
  `gming` (a tabletop game he runs as game master), `attending`, or `volunteering`.
- `start_date` and `end_date` (ISO dates), `venue`.
- Links: `Presentation` (event or talk page), `Slides`, `Video` (recording) and `Related post`,
  when they exist.

In the JSON these fields are under each entry's `fields` and `links`.

## Answering common questions

- "Where is Chris speaking next?": use `events.ics`, or entries in `events.md` with
  `type: speaking` and a `start_date` on or after today.
- "Has he talked about X?": filter `type: speaking` and match the title and description. For
  related writing use the `chris-chinchilla-content` skill.
- Give the date, the venue and the Presentation link, and say when an event is in the past.
- Event details can change. Point the user to the event's own page for times, tickets and
  location.
