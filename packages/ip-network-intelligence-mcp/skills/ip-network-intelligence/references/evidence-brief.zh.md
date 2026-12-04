# ip-network-intelligence-mcp：证据简报

基于 `lookup_ip`, `lookup_asn`, `parse_user_agent` 的已采集结果或用户提供材料撰写。仅为写简报不新增请求。

## 目标交付

含来源信号与身份限制的网络背景简报。

## 内容

1. 研究问题：研究指定公网 IP、ASN 和 User-Agent 背景。
2. 方法与范围：查询指定公网 IP，读取已确认的 AS 前缀 ASN，并独立解析完整 User-Agent 字符串；区分近似网络位置与个人身份。说明实际执行和跳过的检查。
3. 证据表：公网 IP / ASN | 查询时间 | 网络信号 | 近似位置 | User-Agent 声明 | 局限。
4. 将主要观察逐项关联到记录；分别标注假设、反例、缺失字段和下一步验证。
5. 客户端负责原创写作；有文件工具时导出 Markdown / CSV。

## 范围

公网IP、ASN与User-Agent是独立查询。网络近似地区不是个人地址，User-Agent解析描述字符串而非已验证设备；不扫描主机或访问账号。
