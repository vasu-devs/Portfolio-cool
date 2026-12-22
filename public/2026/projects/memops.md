# MemOps

Check whether a Windows task succeeded and whether its processes stopped

Tools · Source on file · 2026

## What it is

MemOps runs a development command on Windows and checks that its entire process tree stops afterwards. You get separate receipts for the command and the clean-up, so a successful test can still leave a problem to investigate.

## What it does

- **Stop child processes.** A Windows Job Object gives the kernel control of the process tree on completion, failure, timeout or supervisor crash.
- **Isolate containers.** MemOps can start a Docker Compose stack and stop its containers afterwards. It never deletes data volumes.
- **Recover after a crash.** A background worker checks recorded ownership and retries at increasing intervals. It leaves live owners and unrelated apps alone.
- **Limit a job.** Set a memory ceiling or timeout, cancel explicitly or use the single heavy-job slot shared with LaptopGuard.
- **Inspect the history.** Open a searchable HTML snapshot without running a server.

## How it is used

The native app and command line need 64-bit Windows and Python 3.11 or newer. No additional Python packages or cloud account are required.

```
python .\dist\memops.pyz demo
python .\dist\memops.pyz run --name 'Backend checks' --profile test --timeout 300 -- python -m unittest discover
python .\dist\memops.pyz dashboard --output .\output\my-dashboard.html
```

## Who owns the process?

Imagine two coding sessions running the same test stack. Closing one should release what it started and leave the other alone. A process name can’t tell me which session owns it. I need a record made when the session starts the service.

## Where it stands

Private Windows version 0.2.0 dated 22 September 2026. No public download or signed installer. Free and Pro modes exist. Nothing has been sold.

Only commands launched through MemOps qualify. Existing apps and containers stay outside its control. There’s no machine-wide memory cap.

## Availability

The source is not public.
