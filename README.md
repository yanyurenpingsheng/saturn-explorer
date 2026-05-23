# Saturn Explorer

一个使用 React + Vite + TypeScript 创建的前端小项目。页面以深空为背景，中心展示土星和土星环，六颗卫星围绕土星缓慢运行。点击卫星后，会从土星发射火箭并弹出 HUD 风格的信息面板。

## 技术栈

- React
- Vite
- TypeScript
- CSS 动画

## 本地运行

```bash
npm install
npm run dev
```

然后在浏览器中打开终端提示的本地地址，通常是：

```text
http://localhost:5173
```

## 已包含内容

- 土星、光晕、土星环
- Titan, Enceladus, Mimas, Iapetus, Rhea, Dione 六颗可点击卫星
- 不同轨道半径与速度的卫星环绕动画
- 点击卫星后发射小火箭
- 火箭抵达后显示卫星信息面板
- 每颗卫星的幻想地标图片占位图

## 项目结构

```text
saturn-explorer/
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.css
    ├── App.tsx
    └── main.tsx
```
