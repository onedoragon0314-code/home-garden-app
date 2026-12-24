# 家庭菜園ノート 紹介動画（音ハメ版）

[Remotion](https://www.remotion.dev/) で作った約32秒（30fps）の紹介動画です。BGMのビートを検出し、カット・テロップ・ズームを自動でビートに合わせています。

- 横動画（1920×1080）: `plant-care-card-intro.mp4`
- 縦動画（1080×1920、ショート/リール向け）: `plant-care-card-intro-vertical.mp4`
- BGM: `public/bgm/bgm.wav`（`scripts/compose-bgm.py` で合成したオリジナル曲。120BPM・4/4・16小節。外部音源は使っていないので商用利用可）

## 音ハメの仕組み

| 何が | どこに合わせるか | 設定場所 |
| --- | --- | --- |
| カット（シーン切り替え） | 小節頭（ダウンビート） | `src/sync.ts` の `SCENE_PLAN`（何小節目から何小節） |
| ズーム | 毎拍（カット頭が最強、小節頭→各拍の順に弱く） | `src/sync.ts` の `ZOOM` |
| テロップ | 各シーン内の拍（`b(2)` = 2拍目、`b(0.5)` = 裏拍） | 各 `src/scenes/*.tsx` |
| 白フラッシュ | カット頭 | `src/PromoVideo.tsx` の `CutFlash` |

ビートは `scripts/detect-beats.py`（librosa）がBGMの音から検出し、`src/beats.json` に書き出します。

| シーン | 小節 | 内容 |
| --- | --- | --- |
| Opening | 0–1 | アイコンが芽吹き、2拍目にタイトル |
| Problem | 2–3 | 野菜が裏拍ごとに登場、「今日、水やりは必要？」 |
| Register | 4–6 | STEP 1 植物が1拍ごとに1行ずつ追加 |
| Watering | 7–10 | STEP 2 9小節目のクラッシュで土が「乾いている」→「約1000mL」 |
| Features | 11–12 | 3つの特徴が1拍ずつ登場 |
| Ending | 13–15 | 14小節目頭でタイトル、URL、最後の和音 |

## 使い方

```bash
npm i
npm run setup:python   # librosa などを .venv に入れる（初回のみ）

npm run dev            # Remotion Studio でプレビュー
npm run bgm            # BGMを作り直す（scripts/compose-bgm.py）
npm run beats          # BGMからビートを検出 → src/beats.json
npm run render         # 横動画を out/ に書き出し
npm run render:vertical
npm run qa             # 書き出した動画の切り替わりがビートに乗っているか確認
```

### BGMを差し替えるとき

1. 新しい曲を `public/bgm/bgm.wav` に置く（**商用利用できる音源のみ**）
2. `npm run beats` でビートを検出し直す
3. 必要なら `src/sync.ts` の `SCENE_PLAN` で各シーンの小節数を調整
4. `npm run render && npm run render:vertical && npm run qa`

フォント: Zen Maru Gothic（SIL Open Font License、`public/fonts/OFL.txt`）
