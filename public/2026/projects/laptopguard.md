# LaptopGuard

Keep two large Windows builds from starting at the same time

Tools · Local work · 2026

## What it is

LaptopGuard checks free disk space before a Windows development job starts. If a build already holds the lock, a second guarded build has to wait. Low memory produces a warning, so the developer can still run a smaller job.

## What it does

- **Check the disk.** The launcher refuses a new guarded job when the system drive has less than 25 GiB free.
- **Separate warnings from refusals.** The checker can return a memory warning and still allow a job. Exit code 2 means a blocking condition was found. Code 3 means the check failed.
- **Keep builds apart.** A lock belongs to the running job for the duration of the command. The launcher releases it even when the command fails.
- **Set a default for Node.** The wrapper supplies a 4096 MiB limit for the old generation of the JavaScript heap unless the environment already specifies one. An explicit command-line setting can override the default.

## How it is used

For example, a developer can run the TypeScript checker through the wrapper. The executable and its arguments are passed separately.

```
.\Start-GuardedJob.ps1 -FilePath 'node.exe' -JobArguments @('node_modules/typescript/bin/tsc', '--noEmit')
```

## Under the hood

- Admission: The checker reports blocking reasons separately from memory warnings. The launcher reads the policy on every run.
- Scope: A Windows mutex, a lock shared within the session, lets only one guarded command run at a time.

## Where it stands

These PowerShell scripts were written for one Windows laptop in September 2026. A command started outside the wrapper can still run alongside a guarded build. The wrapper does not monitor memory growth or supervise detached processes.

## Availability

The source is not public.
