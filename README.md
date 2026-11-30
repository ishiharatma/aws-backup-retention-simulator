# aws-backup-retention-simulator

*他の言語で読む/Read this in other languages:* [![🇯🇵 日本語](https://img.shields.io/badge/%F0%9F%87%AF%F0%9F%87%B5-日本語-white)](./README.ja.md) [![🇺🇸 English](https://img.shields.io/badge/%F0%9F%87%BA%F0%9F%87%B8-English-white)](./README.md)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://ishiharatma.github.io/aws-backup-retention-simulator/)

![index](./images/index-en.png)

Browser-based simulators for designing AWS backup retention against ransomware dwell time. Compare your backup settings with how long an attacker may stay hidden before detection, and see whether you can still restore the pre-intrusion state and how much storage it takes.

## Tools

### Amazon Aurora

![Aurora simulator](./images/aurora-en.png)

- **Retention design** — Automated backups (PITR), daily and weekly snapshots, and copies to another Region or account
- **Billed backup storage** — Snapshots within the automated backup retention period are free, while copies are always billed at full size. The free allowance equal to the cluster volume is applied to PITR storage
- **Restorable points** — For a given dwell time, shows which snapshots from before the intrusion are still kept and how many days of data a restore loses
- **Vault Lock and audit logs** — Separates recovery points protected by Vault Lock from PITR, and checks whether audit logs are kept long enough to identify the intrusion date

### Amazon S3

![S3 simulator](./images/s3-en.png)

- **Protection layers** — Noncurrent version retention (NoncurrentDays), Object Lock (governance / compliance), AWS Backup (continuous and weekly), Vault Lock, and replication to another account
- **Storage estimate** — Current versions, noncurrent versions, AWS Backup and the replica
- **Attacker permissions** — Three levels: object write/delete only, bucket settings (lifecycle rules, version deletes), and account administrator. Each recovery path shows whether it survives and why not
- **Partial protection** — Shows when Object Lock protects only objects updated within the retention period

## Common Features

- **Dwell-time presets** — Medians from Mandiant M-Trends 2026 (2025 investigations): overall 14 days, ransomware-related 9 days, JAPAC 15 days, EMEA 20 days, cyber espionage 122 days
- **Sources on every page** — Assumptions and links to the AWS documentation each calculation is based on
- **Japanese/English language switching** — Toggle the UI language with a button; auto-detects the browser's language on load. The choice carries over between pages
- **Dark mode support** — Automatically adapts to system color scheme
- **No data sent** — Runs entirely in the browser; no build step or dependencies

## Usage

Open `docs/index.html` in any modern browser.

Hosted on GitHub Pages: `https://ishiharatma.github.io/aws-backup-retention-simulator/`

Append `?lang=ja` or `?lang=en` to a URL to open it in a specific language.

## Deployment

```bash
git clone https://github.com/ishiharatma/aws-backup-retention-simulator.git
cd aws-backup-retention-simulator
# Push to main branch
# Enable GitHub Pages: Settings > Pages > Branch: main / docs
```

## Repository Structure

```
aws-backup-retention-simulator/
├── README.md
├── README.ja.md
├── LICENSE
├── images/                # Screenshots for the README
└── docs/                  # Published with GitHub Pages
    ├── index.html         # Tool list
    ├── aurora.html        # Amazon Aurora simulator
    ├── s3.html            # Amazon S3 simulator
    └── assets/
        ├── common.css     # Shared styles
        └── common.js      # Language switching and footer
```

To add a simulator for another service, create `docs/<service>.html`, load `assets/common.css` and `assets/common.js`, and add a link to the navigation of each page and a card to `index.html`.

## Disclaimer

The results are estimates based on simplified models (for example, data size is assumed constant and prices are not included). Check actual usage with Amazon CloudWatch metrics and AWS Cost Explorer before making decisions.

## License

MIT License — Copyright (c) 2026 issy. See [LICENSE](./LICENSE).
