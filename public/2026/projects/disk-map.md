# Disk map

See how much Btrfs storage only snapshots still hold

Tools · Local tool · 2026

## What it is

Disk map shows what fills a Btrfs drive without counting shared storage twice. A file, its clone and a snapshot can all point to the same block. The map assigns its compressed size to the first path that references it.

Live volumes come first. Whatever the snapshots still account for exists only in recovery points.

## What it does

- **Read metadata.** The scanner records each file’s inode, parent, type, modification time, length and storage extents. It never opens file contents or saves symlink destinations.
- **Compare snapshots.** After live volumes, the scanner visits snapshots from newest to oldest. Each previously counted extent adds nothing.
- **Balance the device.** The total includes live and snapshot data, both copies of metadata and system blocks, unused allocation, free space, the boot partition and partition gaps. The build stops if the sum differs from the device size.
- **Explore the map.** Open a treemap tile or search for a folder or large file. A ranked list sits beside the map. Tabs cover snapshots, byte totals, clean-up candidates and changes since an earlier audit.
- **Look up a path.** Compressed tables hold file records and folder totals. Lookups need neither administrator rights nor access to the live disk.

## How it is used

Open the map in a browser offline. To search beyond the map, run these commands from the audit folder.

```
./lookup.py --tree <volume> --limit 20 --min-mib 128
./lookup.py --tree <volume> --folders '<part of a path>'
./lookup.py --snapshots --folders '<part of a path>'
```

Matches rank by attributed bytes. Use `--logical` for file length or `--limit 0` for every match.

## How it works

Python streams tab-separated records into Zstandard archives, totals them by folder and embeds the summary in a single HTML page with inline SVG and script.

- Scanner: The Btrfs tree-search ioctl returns inodes, names and extents. The FAT boot partition needs an ordinary directory walk.
- Shared storage: A bitmap tracks extent addresses at 4 KiB intervals.
- Inventory: Each volume and snapshot gets a separate archive. Escaping preserves unusual filenames.
- Folders: Totals include file counts, logical length, attributed bytes, inline data, extent references and bytes modified in the last 7 days and 24 hours.
- Device: The scan samples partition sizes and Btrfs allocation through sysfs.
- Checks: Validation compares archive counts and totals. Separate checks sample live paths and exercise the page at six widths with Playwright.

## Where it stands

One local run on 14 December 2026 took about twelve minutes. Validation reopened every archive. The total matched the device size after accounting for a small signed difference from changes during the live scan. Private filenames keep the inventory local and out of Git.

The scripts assume a fixed device and volume layout. The scan captures changes at different times and can’t assign metadata to individual paths. A folder’s size can’t predict what deleting it would free because other paths may share its blocks. Neither deletion nor restoration was tested.

## Availability

The source is not public.
