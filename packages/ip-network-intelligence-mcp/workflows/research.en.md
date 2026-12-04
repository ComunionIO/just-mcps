# IP and Network Intelligence: research

1. Clarify the question, supplied identifiers, marketplace or jurisdiction, dates, sample limits and spending cap.
2. Inspect the relevant tools: `lookup_ip`, `lookup_asn`, `parse_user_agent`. Select only the calls needed for this question.
3. Run the discovery tool when available, or ask for the exact identifier required by a lookup. Inspect actual records before reusing an ID or URL. Never substitute account, content and product identifiers for one another.
4. Request one page or record at a time. Carry a cursor only into the same tool and query context. Do not infer additional input parameters from response metadata.
5. Compare like-for-like records. Keep source links, dates, sample counts and unavailable fields. Use supplied materials without new calls when the user requests it.
6. Produce a sourced comparison table and an observation-led brief. The client model performs all analysis and writes local CSV/Markdown only when it has file tools.

## Evidence table

| Record / source link | Identifier | Collected / source date | Observed facts | Missing fields | Research implication |
| --- | --- | --- | --- | --- | --- |

## Stop conditions

Stop on missing required input, an unaffordable quote, an uncertain execution or a mismatched identifier. Do not retry to conceal an empty or partial sample. Request missing inputs or use the general OpenAny catalog for capabilities outside this package.

## Package scope

Look up supplied public IP and ASN records and parse User-Agent strings for network research.

Supplied public IP, ASN and User-Agent queries are separate operations. Approximate network location is not a personal address. A parsed User-Agent describes a string, not a verified device. No scanning or account access is included.

## Task-specific method

Use the IP supplied by the user; never substitute the gateway or local machine IP. If an ASN is returned, confirm its AS-prefixed identifier before lookup_asn. parse_user_agent requires the user's explicit string. Keep network claims distinct from person/device identity.

supplied object | returned identity | network/browser context | approximate region | uncertainty
