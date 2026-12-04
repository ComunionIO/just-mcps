# hyperliquid-perps-research-mcp：证据简报

基于 `get_perpetual_metadata`, `get_candles`, `get_funding_history` 的已采集结果或用户提供材料撰写。仅为写简报不新增请求。

## 目标交付

按标的对齐、含周期与时间单位背景的市场表。

## 内容

1. 研究问题：比较 Hyperliquid 永续元数据、K 线与资金费率观察。
2. 方法与范围：为各工具选择精确 request.type。K 线的 req 内包含 coin、interval 和毫秒起止时间；资金费率使用独立 coin 与 startTime 字段。说明实际执行和跳过的检查。
3. 证据表：Coin / dex | 请求类型 | 周期 | 毫秒范围 | 观察 | 来源背景。
4. 将主要观察逐项关联到记录；分别标注假设、反例、缺失字段和下一步验证。
5. 客户端负责原创写作；有文件工具时导出 Markdown / CSV。

## 范围

仅市场数据；不下单、签名、加杠杆或托管资金
