//トークンの定義
export const tokens = {
  color: {
    //文字
    ink: "#302925",
    inkSoft: "#6B605B",
    inkLight: "#928680",

    // 背景
    bg: "#EAE6E0",
    paper: "rgba(255, 255, 255, 0.82)",
    paperStrong: "#F5F1EB",
    paperMuted: "rgba(225, 222, 217, 0.88)",

    //アクセントカラー
    accent: "#65534D",
    accentDark: "#453832",
    accentLight: "#A18D80",

    // 補助カラー
    secondary: "#A99A8C",
    secondaryLight: "#D8CEC3",

    //線
    line: "rgba(65, 52, 46, 0.16)",
    border: "#D8D0C8",
    borderStrong: "#B9AAA0",

    //yes/noの色
    success: "#607B61",
    successBg: "#E5EDE3",

    warning: "#B58A4A",
    warningBg: "#F4ECDD",

    error: "#A6534B",
    errorBg: "#F4E7E4",

    info: "#647C8B",
    infoBg: "#E7EDF0",

    // 白・黒
    white: "#FFFFFF",
    black: "#211C19",

    // ボタンカラー
    button: "#908989",
    buttonHover: "#7D7676",
    buttonActive: "#6D6666",
    buttonText: "#FFFEFE",

    // ログインボタン専用カラー
    loginButton: "#A8331E",
    loginButtonHover: "#8F2A19",
    loginButtonActive: "#762316",
  },

  // フォント、余白、角丸、影、アニメーションのまとめ
  //フォント
  font: {
    base: '"Yuji Boku", serif',
  },
  space: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  //余白
  radius: { sm: 4 }, //角丸
  shadow: { card: "0 8px 24px rgba(34, 28, 25, 0.12)" },
  //影
  motion: { durationFast: 150, durationNormal: 300, durationSlow: 500 },
};

//css変数に変換するための関数
const toKebab = (key) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

//css変数を適用する関数
export function applyCssVariables(root = document.documentElement) {
  for (const [group, values] of Object.entries(tokens)) {
    if (group === "motion") continue;
    for (const [key, value] of Object.entries(values)) {
      const css = typeof value === "number" ? `${value}px` : value;
      root.style.setProperty(`--${group}-${toKebab(key)}`, css);
    }
  }
}
