# MemOps

Check which Windows processes are still running after a job finishes

Tools · Source on file · 2026

## What it is

MemOps runs a development task and cleans up after it. It launches a command inside a Windows Job Object, records what the task owns, and checks that the whole process tree has stopped when the command ends. Version 0.2 is a native Windows app with a background worker, alongside a command line.

## What it does

- **Stops the whole process tree.** On completion, on failure, on timeout, and when the supervisor itself crashes. The native clean-up is backed by the Windows kernel.
- **Handles Docker Compose stacks.** It can start an isolated Compose stack and stop its containers afterwards. Data volumes are never deleted.
- **Two separate verdicts.** Whether the command succeeded and whether the clean-up succeeded are reported separately, each with a receipt.
- **Recovers in the background.** After a crash the worker reconciles exactly the resources a task owned, with retry backoff, and leaves live owners and unrelated apps alone.
- **Limits and one heavy slot.** Optional memory ceilings per job, timeouts, explicit cancellation, and a shared slot for one heavy job at a time that LaptopGuard also respects.
- **A dashboard with no server.** A standalone, searchable HTML snapshot of tasks, so viewing it needs nothing running.

## How it is used

It needs 64-bit Windows and Python 3.11 or newer, with no other Python dependencies and no cloud account. From the command line:

```
python .\dist\memops.pyz demo
python .\dist\memops.pyz run --name 'Backend checks' --profile test --timeout 300 -- python -m unittest discover
python .\dist\memops.pyz dashboard --output .\output\my-dashboard.html
```

## Who owns the process?

Imagine two coding sessions running the same test stack. Closing one should release what it started and leave the other alone. A process name can’t tell me which session owns it. I need a record made when the session starts the service.

## Where it stands

Version 0.2.0 for Windows, dated 22 September 2026. The repository is private, so there is nothing to download here. A Free and Pro split is built in, and nothing has been sold.

Only commands started through MemOps are covered; apps and containers that are already running are not enrolled. There is no machine-wide memory cap and no signed installer.

## Availability

The source is not public.
