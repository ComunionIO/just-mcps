# 网站质量与性能审计：证据简报

使用 `list_sitemap_urls`, `inspect_page`, `run_lighthouse` 的已有输出。先用已采集证据，超过已批准范围的开销需另行确认；撰写本简报无需新增请求。

## 交付结构

1. 问题、平台或地区、采集日期与样本范围。
2. 带来源的观察值表，保留标识及缺失字段。
3. 三到五项有证据支持的观察，明确区分假设与事实。
4. 局限与未解决问题，不用小样本推断总体规模。
5. 下一步及所需的具体新增数据。

内容草稿只使用已确认的产品事实并保持原创；评论中的意见不是已核实产品承诺。写作及本地导出由客户端控制。

## 领域边界

先发现URL，再逐页检查。tasks数组只允许一个页面，需检查任务级状态并保留运行环境。Lighthouse是实验室测量，不是真实用户Core Web Vitals，也不自动审计全站。

## 领域报告列

URL | audit/device/time | observed issue or score | evidence | suggested action

先发现URL，再逐页检查。tasks数组只允许一个页面，需检查任务级状态并保留运行环境。Lighthouse是实验室测量，不是真实用户Core Web Vitals，也不自动审计全站。
