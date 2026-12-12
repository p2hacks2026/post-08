//トークンの定義
export const tokens = {
  color: {
    ink: '#211d1b',
    inkSoft: '#625957',
    // 背景
    bg: '#eeece8',
    paper: 'rgba(255, 255, 255, 0.88)',
    paperStrong: '#e8dfd0',
    codeBg: '#f4f1ed',

    //アクセントカラー
    accent: '#655956',
    accentDark: '#403735',
    //線
    line: 'rgba(50, 43, 40, 0.16)',
    border: '#dedbd8',

    //yes/noの色
    success: '#4CAF50',
    error: '#F44336',
  },

  // フォント、余白、角丸、影、アニメーションのまとめ
  //フォント
  font: {
    base: '"Shippori Mincho", "Yu Mincho", "Hiragino Mincho ProN", serif',
  },
  space: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  //余白
  radius: { sm: 4 },//角丸
  shadow: { card: '0 8px 24px rgba(34, 28, 25, 0.12)' },
  //影
  motion: { durationFast: 150, durationNormal: 300, durationSlow: 500 },
}

//css変数に変換するための関数
const toKebab = (key) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

//css変数を適用する関数
export function applyCssVariables(root = document.documentElement) {
  for (const [group, values] of Object.entries(tokens)) {
    if (group === 'motion') continue
    for (const [key, value] of Object.entries(values)) {
      const css = typeof value === 'number' ? `${value}px` : value
      root.style.setProperty(`--${group}-${toKebab(key)}`, css)
    }
  }
}