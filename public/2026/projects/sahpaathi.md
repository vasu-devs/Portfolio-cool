# Sahpaathi

Mark a class register on the web and review attendance on mobile

Work · School management app · 2026

## What it is

Sahpaathi brings school administration and a family’s view of school records into one system. Attendance shows the split clearly. A teacher needs a whole register, while a family needs the record for one student.

## What it does

- **Take attendance.** The web register loads an entry for each student. Staff edit the draft and save the set together. The result reports how many were marked and how many absence notices were triggered.
- **Manage the school day.** The web workspace also covers admission, timetables, exams, fees and transport.
- **Look up a record.** The mobile app has separate screens for attendance, fees and notices. A family can go straight to the record it needs.

## How it is used

1. Open the register for the class and date. Check the status beside each name before saving.
2. Review the marked count and absence notification count separately.
3. Use the attendance screen on the phone to look up the student’s record.

## Under the hood

- Web and mobile: The web pages handle batch edits. The mobile screens present a narrower set of records.
- Service: Separate API modules handle attendance, communications and fees. The web client is generated from the API description so its request types follow that contract.

## Where it stands

A count of notifications triggered by the register does not confirm that every family received or read a message.

## Availability

The source is not public.
