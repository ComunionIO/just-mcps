# stock-fundamentals-research-mcp：证据简报

基于 `get_company_facts`, `get_income_statements`, `get_balance_sheets`, `get_institutional_holdings`, `get_beneficial_ownership`, `get_insider_ownership` 的已采集结果或用户提供材料撰写。仅为写简报不新增请求。

## 目标交付

对齐期间的公司数据简报，保留披露日期、单位与缺失值。

## 内容

1. 研究问题：比较指定公司的财务报表与披露持仓记录。
2. 方法与范围：确认 ticker 与市场，对齐报表期间和币种，按披露日期单独检查持仓记录。公司事实、财务报表与滞后披露分别登记。说明实际执行和跳过的检查。
3. 证据表：Ticker / 市场 | 报表或披露 | 期间 / 披露日期 | 币种 / 单位 | 观察值 | 缺失背景。
4. 将主要观察逐项关联到记录；分别标注假设、反例、缺失字段和下一步验证。
5. 客户端负责原创写作；有文件工具时导出 Markdown / CSV。

## 范围

公司、报表期间与披露日期分别标注；13F 为滞后披露，不代表实时仓位或交易建议。
