---
title: 春风从窗口进来
description: Sakurairo Astro Theme 的第一篇迁移手记。
date: 2026-07-17
modified: 2026-07-17
cover: /sakurairo-river.png
highlight: "#65c6c4"
tags: [Astro, 开发手记]
category: 开发日志
author: Sakurairo
featured: true
---

这里记录 Sakurairo 从 WordPress 主题迁移为 Astro 主题的过程。

## 为什么选择 Astro

新的主题保留原作中让人一眼记住的全屏封面、打字签名、文章卡片、归档、分类、标签、友链与展示页面，同时把 WordPress 的动态能力拆成 Astro 可以静态生成的内容结构。

> 静态并不意味着安静不动。页面仍然可以保留樱花、音乐、灯箱和细腻的交互。

## 配置示例

主题能力集中在一个清晰的配置对象中：

```ts
export const theme = {
  features: {
    sakura: true,
    darkMode: true,
    galleryLightbox: true,
  },
};
```

## 写在最后

你可以把这里换成自己的博客、站点故事、主题说明，或者任何更偏文艺一点的记录。图片、代码和二级标题也会自动接入灯箱、复制按钮与文章目录。

<img src="../../sakurairo-river.png" alt="樱花树、草地与河流组成的春日封面" />
