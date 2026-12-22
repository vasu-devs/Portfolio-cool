# Sahpaathi

Take attendance for a class online and check one student’s record by phone

Work · School management app · 2026

## What it is

Sahpaathi gives teachers a web register for the whole class and families a mobile view of one student’s attendance. Saving a register reports how many students were marked and how many absence notices were triggered.

## What it does

- **Mark a class.** Staff edit a draft entry for each student and save the register together.
- **Manage the school day.** The web workspace covers admissions, timetables, exams, fees and transport.
- **Check a record.** Families have separate mobile screens for attendance, fees and notices.

## How it is used

1. Select a class and date and check each name before saving.
2. Compare the marked and notification counts.
3. Open attendance on the phone to review a student’s record.

## Under the hood

- Web and mobile: Staff edit records in batches. Mobile screens focus on individual records.
- Service: Attendance, communications and fees have separate API modules. Generating the web client from the API description keeps request types aligned.

## Where it stands

The notice count can’t confirm delivery or tell whether a family read the message.

## Availability

The source is not public.
