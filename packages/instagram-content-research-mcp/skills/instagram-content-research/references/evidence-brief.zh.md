# instagram-content-research-mcp：证据简报

基于 `get_profile`, `list_reels`, `get_post_comments` 的已采集结果或用户提供材料撰写。仅为写简报不新增请求。

## 目标交付

含 Reels 来源参考与评论主题的账号内容简报。

## 内容

1. 研究问题：研究已知 Instagram 账号的公开 Reels 与受众问题。
2. 方法与范围：资料读取使用用户 ID，Reels 列表使用 handle。评论使用精确公开 URL 或 shortcode；长标识保持字符串，并核对记录所属账号。说明实际执行和跳过的检查。
3. 证据表：账号 ID / handle | Reel URL | 采集日期 | 内容观察 | 评论证据 | 缺失字段。
4. 将主要观察逐项关联到记录；分别标注假设、反例、缺失字段和下一步验证。
5. 客户端负责原创写作；有文件工具时导出 Markdown / CSV。

## 范围

主页查询需要用户 ID，Reels 使用账号 handle，评论使用公开帖子/Reel URL 或准确短码。长标识应保留字符串，不从已舍入的数字重建。不推导受众画像。
