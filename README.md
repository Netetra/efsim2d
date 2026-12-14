# Electric field simulator 2D

卒業研究で制作中の2Dの静電界シミュレーター
FDM + ディリクレ境界条件のみ実装済み

- `src/` パラメータ入力と計算結果を確認する画面
- `lib/` シミュレーター本体

https://efsim2d.netetra.dev でGithub Pagesを用いてホストしています。

## Setup
```sh
pnpm i
```

## Build
```sh
pnpm build
```
`dist/`以下に`index.html`とその他ファイルが生成されます。
