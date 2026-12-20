# Disk map

See which folders account for disk usage

Tools · Local tool · 2026

## What it is

Disk map is a set of scripts that work out what is filling a Btrfs drive, and a single offline page that shows the answer as an interactive map. It reads the filesystem's own metadata, so it never opens a file's contents, and it charges every stored block to exactly one path so the totals can be added up.

It is for a Linux disk where the usual folder-size tools mislead: snapshots, cloned files and hard links share storage, and compression makes file length differ from space used.

## What it does

- **Scans metadata, not files.** The scanner walks each Btrfs subvolume's metadata on the running machine and records every file's inode, parent, type, modification time, length and extent accounting. It does not copy contents or store where symlinks point.
- **Counts each block once.** The first reference to a physical extent is charged its whole stored size after compression, and later references to it are charged nothing. Live volumes are processed before snapshots, and snapshots from newest to oldest.
- **Separates snapshot-only data.** Because live volumes go first, whatever is left for the snapshots is data that only recovery points still hold.
- **Balances a byte ledger.** A ledger accounts for the whole device: live data, snapshot-only data, both copies of metadata and system blocks, unused allocation, free space, the boot partition and partition gaps. The build stops if the lines do not sum to the device's size.
- **An interactive map.** A treemap of categories with a ranked list beside it, and tabs for folders, large files, snapshots, the byte ledger, clean-up candidates and change since an earlier audit. Tiles open into folders, and a search box finds a folder or large file.
- **Offline lookups.** Full per-file records and per-folder totals are kept as compressed tables. A lookup script resolves full paths from them without administrator rights and without touching the live disk.

## How it is used

Open the map page in a browser; it needs no server and loads nothing from the network. For anything the map does not list, query the saved inventory from the audit folder:

```
./lookup.py --tree <volume> --limit 20 --min-mib 128     # largest files on one volume
./lookup.py --tree <volume> --folders '<part of a path>' # folder totals matching a name
./lookup.py --snapshots --folders '<part of a path>'     # the same, inside snapshots
```

Matches are ranked by attributed bytes. `--logical` ranks by file length instead, and `--limit 0` streams every match.

## How it works

The scan is a pipeline of small Python scripts. One walks the metadata and streams tab-separated rows; the next splits that stream into one Zstandard archive per volume; a summariser rolls files up into folder totals; an assembler builds the categories and the ledger and writes the map page with its data embedded.

- Scanner: Python calling the Btrfs tree-search ioctl directly, reading inode, name and file-extent records for each subvolume. The FAT boot partition is walked as ordinary directories
- Deduplication: a bitmap of seen extent addresses at 4 KiB granularity, so a shared extent is charged once
- Inventory: one Zstandard-compressed table per volume and per snapshot, with a header row; names are escaped so odd filenames survive
- Folder totals: files, file length, attributed bytes, inline bytes, raw extent references, and bytes modified in the last 7 days and 24 hours
- Device counters: partition sizes and Btrfs allocation read from sysfs, sampled alongside the scan
- Map page: one HTML file with inline SVG and script and the summary data embedded; no external scripts or stylesheets
- Checks: a validator that reopens every archive and compares record counts and volume totals, a sample check of looked-up paths against the live files, and a Playwright script that drives the page at six widths

## Where it stands

A local audit run once, on 14 December 2026; the scan took about twelve minutes on a running machine. Its validation reopened every archive and the ledger summed to the device size, with a small signed difference recorded for changes during the scan. The inventory holds private file names, so it stays local and is excluded from Git.

It is written for one machine: the volume layout and the device are fixed in the scripts. The inventory is live and not atomic, so files that change during the scan shift the totals slightly. Metadata bytes cannot be assigned to individual paths. A folder's attributed size does not predict what deleting it would free, because shared blocks are charged to whichever path was seen first. No deletion or restore was tested.

## Availability

The source is not public.
