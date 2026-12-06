# 家庭菜園ノート 紹介動画

[Remotion](https://www.remotion.dev/) で作った約27秒（30fps）の紹介動画です。
完成版:
- 横動画（1920×1080）: `plant-care-card-intro.mp4`
- 縦動画（1080×1920、ショート/リール向け）: `plant-care-card-intro-vertical.mp4`

| シーン | 内容 |
| --- | --- |
| Opening | アイコンが芽吹き、タイトル表示 |
| Problem | 「今日、水やりは必要？」 |
| Register | STEP 1 植物を登録 |
| Watering | STEP 2 土の状態を「乾いている」に変えると水やり目安が約1000mLに |
| Features | 端末に保存・オフライン・ホーム画面に追加 |
| Ending | URL（plant-care-card.pages.dev） |

```bash
npm i
npm run dev      # Remotion Studio でプレビュー
npm run render            # 横動画を out/ に書き出し
npm run render:vertical   # 縦動画を out/ に書き出し
```

フォント: Zen Maru Gothic（SIL Open Font License、`public/fonts/OFL.txt`）
