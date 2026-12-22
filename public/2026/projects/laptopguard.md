# LaptopGuard

Run one guarded Windows build at a time and check disk space before it starts

Tools · Local work · 2026

## What it is

LaptopGuard keeps Windows builds from overlapping when you launch them through its PowerShell wrapper. Low memory triggers a warning so you can still run a smaller job. Low disk space blocks the start.

## What it does

- **Disk space.** The system drive needs at least 25 GiB free.
- **Exit codes.** Code 2 means a condition blocks the job. Code 3 means the check itself failed.
- **Build lock.** The wrapper releases the lock even if the command fails.
- **Node heap.** The default old-space limit is 4096 MiB unless the environment sets one. A command-line limit takes precedence.

## How it is used

Pass the executable and arguments separately, as in this TypeScript check.

```
.\Start-GuardedJob.ps1 -FilePath 'node.exe' -JobArguments @('node_modules/typescript/bin/tsc', '--noEmit')
```

## Under the hood

- Policy: The launcher rereads the policy on each run and separates warnings from blocking conditions.
- Lock: A Windows mutex lets only one guarded command run at a time in each session.

## Where it stands

Written for one Windows laptop in September 2026. Commands outside the wrapper can overlap. It neither tracks memory growth nor supervises detached processes.

## Availability

The source is not public.
