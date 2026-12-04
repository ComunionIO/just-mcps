# telegram-channel-research-mcp: domain research

## Task

Research posts from a known public Telegram channel.

## Method

Start with a supplied public handle, inspect channel context and selected post pages, then read an exact post URL when needed. Preserve source identity and supported backup scope; private channels are outside the task.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_channel`, `list_channel_posts`, `get_post`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Channel handle | Post URL | Available date | Attributed claim | Repetition | Coverage

## Deliverable

A public-channel brief with dated post references, repeated claims and open questions.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read a supplied public channel handle, one page of posts or a specific public post URL. No platform-wide discovery, private groups, member lists, real-time monitoring or messages are included.
