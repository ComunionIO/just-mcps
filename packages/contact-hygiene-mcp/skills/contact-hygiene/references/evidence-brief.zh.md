# 邮箱与电话数据质量校验：证据简报

使用 `verify_email`, `check_disposable_email`, `validate_phone_format` 的已有输出。先用已采集证据，超过已批准范围的开销需另行确认；撰写本简报无需新增请求。

## 交付结构

1. 问题、平台或地区、采集日期与样本范围。
2. 带来源的观察值表，保留标识及缺失字段。
3. 三到五项有证据支持的观察，明确区分假设与事实。
4. 局限与未解决问题，不用小样本推断总体规模。
5. 下一步及所需的具体新增数据。

内容草稿只使用已确认的产品事实并保持原创；评论中的意见不是已核实产品承诺。写作及本地导出由客户端控制。

## 领域边界

只核验用户提供的联系方式，不发现联系人或发消息。一次性邮箱标记与可投递性分开，电话格式与实时可达性分开；未知和catch-all保持未确定。

## 领域报告列

contact reference | requested check | returned status | uncertainty | recommended correction

只核验用户提供的联系方式，不发现联系人或发消息。一次性邮箱标记与可投递性分开，电话格式与实时可达性分开；未知和catch-all保持未确定。

## 邮箱回退与电话输入

validate_phone_format的request.telephone_number仅接受不带+的数字；国内格式需request.input_format指定ISO3国家码，request.output_format可为E164、PLUS_E164、NATIONAL或ISO3国家格式。verify_email可传max_cost_usd，运行时还提供allow_fallback（布尔，默认true）和max_total_cost_usd（正USD十进制字符串，最多6位小数）。get_tool_info同时检查主备报价。仅确认安全且未收费的失败可回退一次；超时、状态未知或成功空结果均不切换。主备字段与状态词可能不同。
