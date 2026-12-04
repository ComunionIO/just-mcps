# 邮箱与电话数据质量校验：调研

1. 明确问题、用户提供的标识、平台或地区、时间范围、样本数量和预算。
2. 检查相关工具：`verify_email`, `check_disposable_email`, `validate_phone_format`。仅选择本次任务需要的调用。
3. 有搜索工具时先发现记录；详情查询需要准确标识。读取实际结果后再复用 ID 或 URL，账号、内容和商品标识不能混用。
4. 每次只请求一个页面或一条记录。游标只在相同工具和查询条件下复用，不从返回元数据推导未提供的输入参数。
5. 同口径比较，保留来源链接、日期、样本量和缺失字段。用户要求仅用已有材料时不发起新调用。
6. 生成带来源的比较表与简报；分析和写作由客户端模型完成，CSV/Markdown 导出需要客户端文件工具。

## 证据表

| 记录 / 来源链接 | 标识 | 采集 / 来源日期 | 观察事实 | 缺失字段 | 调研启示 |
| --- | --- | --- | --- | --- | --- |

## 停止条件

缺少必填输入、报价超预算、执行状态不明或对象标识不匹配时停止。不要重试来掩盖空样本或部分结果。补充输入或通过 OpenAny 通用目录查找包外能力。

## 本包边界

只核验用户提供的联系方式，不发现联系人或发消息。一次性邮箱标记与可投递性分开，电话格式与实时可达性分开；未知和catch-all保持未确定。

## 本领域方法

先确认已有联系方式及所需校验。verify_email和check_disposable_email回答不同问题。电话用request.telephone_number并明确国际号码背景。按实际返回区分有效、无效、未知、catch-all，不发起外联。

contact reference | requested check | returned status | uncertainty | recommended correction

## 邮箱回退与电话输入

validate_phone_format的request.telephone_number仅接受不带+的数字；国内格式需request.input_format指定ISO3国家码，request.output_format可为E164、PLUS_E164、NATIONAL或ISO3国家格式。verify_email可传max_cost_usd，运行时还提供allow_fallback（布尔，默认true）和max_total_cost_usd（正USD十进制字符串，最多6位小数）。get_tool_info同时检查主备报价。仅确认安全且未收费的失败可回退一次；超时、状态未知或成功空结果均不切换。主备字段与状态词可能不同。
