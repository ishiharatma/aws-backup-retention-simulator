# aws-backup-retention-simulator

*他の言語で読む/Read this in other languages:* [![🇯🇵 日本語](https://img.shields.io/badge/%F0%9F%87%AF%F0%9F%87%B5-日本語-white)](./README.ja.md) [![🇺🇸 English](https://img.shields.io/badge/%F0%9F%87%BA%F0%9F%87%B8-English-white)](./README.md)

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://ishiharatma.github.io/aws-backup-retention-simulator/)

![index](./images/index-ja.png)

ランサムウェアの潜伏期間を前提に、AWS のバックアップ保持期間を設計するためのブラウザツールです。侵入から検知までの期間とバックアップの設定を並べて、侵入前の状態に戻せるかと、そのためのストレージ容量を確認できます。

## ツール

### Amazon Aurora

![Auroraシミュレーター](./images/aurora-ja.png)

- **保持期間の設計** — 自動バックアップ（PITR）、日次・週次スナップショット、別リージョン・別アカウントへのコピー
- **バックアップストレージの課金容量** — 自動バックアップの保持期間内のスナップショットは無料、コピーは常に全量で課金されます。PITR にはクラスターボリューム分の無料枠を差し引きます
- **戻せる時点** — 潜伏期間に対して侵入前のスナップショットが残るか、復元で何日分のデータを失うかを表示します
- **Vault Lock と監査ログ** — Vault Lock で守られる復旧点と PITR を分けて扱い、侵入日を特定できるだけ監査ログが残るかも確認します

### Amazon S3

![S3シミュレーター](./images/s3-ja.png)

- **保護の構成** — 古いバージョンの保持（NoncurrentDays）、Object Lock（ガバナンス／コンプライアンス）、AWS Backup（継続・週次）、Vault Lock、別アカウントへのレプリケーション
- **ストレージ容量** — 現行バージョン、古いバージョン、AWS Backup、レプリカの内訳
- **攻撃者の権限** — 「オブジェクトの書き込み・削除だけ」「バケット設定（ライフサイクル、バージョンの完全削除）も変更できる」「アカウント管理者相当」の3段階で、各経路が残るか、残らない理由を表示します
- **部分的な保護** — Object Lock が保持期間内に更新されたオブジェクトしか守れないケースを区別して表示します

## 共通の機能

- **潜伏期間のプリセット** — Mandiant M-Trends 2026（2025年の調査）の中央値。全体 14日、ランサムウェア関連 9日、JAPAC 15日、EMEA 20日、サイバー諜報 122日
- **前提と出典** — 各ページに計算の前提と、根拠にした AWS ドキュメントへのリンクを載せています
- **日本語／英語の切り替え** — ボタンで切り替え。初回はブラウザの言語設定に合わせ、選んだ言語はページ間で引き継ぎます
- **ダークモード対応** — システムのカラースキームに合わせて切り替わります
- **外部送信なし** — ブラウザだけで動きます。ビルドや依存ライブラリは不要です

## 使い方

`docs/index.html` をブラウザで開きます。

GitHub Pages で公開しています：`https://ishiharatma.github.io/aws-backup-retention-simulator/`

URL に `?lang=ja` または `?lang=en` を付けると、その言語で開きます。

## デプロイ

```bash
git clone https://github.com/ishiharatma/aws-backup-retention-simulator.git
cd aws-backup-retention-simulator
# main ブランチに push
# GitHub Pages を有効化：Settings > Pages > Branch: main / docs
```

## リポジトリ構成

```
aws-backup-retention-simulator/
├── README.md
├── README.ja.md
├── LICENSE
├── images/                # README 用のスクリーンショット
└── docs/                  # GitHub Pages で公開
    ├── index.html         # ツール一覧
    ├── aurora.html        # Amazon Aurora シミュレーター
    ├── s3.html            # Amazon S3 シミュレーター
    └── assets/
        ├── common.css     # 共通スタイル
        └── common.js      # 言語切り替えとフッター
```

ほかのサービスのシミュレーターを追加するときは、`docs/<service>.html` を作って `assets/common.css` と `assets/common.js` を読み込み、各ページのナビゲーションと `index.html` のカードにリンクを足します。

## 注意事項

結果は簡略化したモデルによる概算です（データ容量は一定、料金単価は含まないなど）。判断の前に、Amazon CloudWatch のメトリクスや AWS Cost Explorer で実際の使用量を確認してください。

## ライセンス

MIT License — Copyright (c) 2026 issy。詳細は [LICENSE](./LICENSE) を参照してください。
