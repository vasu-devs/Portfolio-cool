# LaptopGuard

Resource management for development jobs

Tools · Local work · 2026

## What it is

LaptopGuard is a set of PowerShell scripts that stop heavy development jobs from freezing a Windows laptop. Before a job starts it checks memory and disk headroom, and it lets only one heavy job run at a time.

## What it does

- **Checks headroom first.** The checker answers with an exit code: 0 for ready, 2 for pressure, 3 when it could not measure. A failed measurement refuses the job.
- **One heavy job at a time.** A guarded job holds a lock for the Windows session, so two of them can never run together.
- **Caps Node's memory.** Node processes started through the wrapper inherit a 4096 MiB heap limit.
- **Caps WSL and Docker.** The shared WSL machine, which Docker runs in, is held to 8 GB of memory and 4 GB of swap.
- **Stops old stacks coming back.** 33 containers from old temporary stacks were set never to restart on their own, with a script to put the old policies back.
- **Keeps receipts.** Each clean-up is recorded with measurements before and after. One freed C: to 64.01 GiB after moving 20.05 GiB of hash-verified files to another drive.

## How it is used

Run Check-Resources.cmd to see the current headroom. Start a heavy command through the wrapper:

```
.\Start-GuardedJob.ps1 -FilePath 'node.exe' -JobArguments @('node_modules/typescript/bin/tsc', '--noEmit')
```

## Where it stands

Local scripts for one machine, dated September 2026; they are not packaged or published. Since 9 September 2026 the memory check is advisory: low memory warns but no longer blocks a job, while the 25 GiB disk floor and the one-job lock still apply.

It covers only commands started through the wrapper, not detached children, and it does not watch or stop a job that grows after it was admitted.

## Availability

The source is not public.
