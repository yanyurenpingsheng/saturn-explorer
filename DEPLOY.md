# Saturn Explorer 发布与搜索收录

## 发布到公网

推荐使用 Vercel、Netlify 或 GitHub Pages 发布 `dist` 目录。

发布前先构建：

```bash
npm run build
```

构建产物在：

```text
dist/
```

## 搜索引擎收录

网站上线后，需要做这些事：

1. 确认线上地址可以直接访问。
2. 绑定一个稳定域名，或至少使用稳定的托管平台域名。
3. 在 Google Search Console / Bing Webmaster Tools 中添加站点。
4. 提交 sitemap。
5. 等待搜索引擎抓取和收录，通常需要数天到数周。

搜索引擎不能保证立即出现结果，但本项目已经加入了基础 SEO 信息、结构化数据、manifest 和 robots.txt。
