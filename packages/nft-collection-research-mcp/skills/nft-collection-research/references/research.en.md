# nft-collection-research-mcp: domain research

## Task

Research NFT metadata and collection records for a supplied contract.

## Method

Confirm chain, contract and token IDs before reading metadata or collection records. Preserve observation time and distinguish token, collection and owner-address records.

1. Establish supplied identifiers, market/time context, required evidence and budget. Relevant tools: `get_nft_metadata`, `list_contract_nfts`, `get_collection_owners`; not every task needs all of them.
2. Inspect get_tool_info for current inputs, nested shapes and pricing. Use confirmed or actually returned identifiers rather than matching names by assumption.
3. Execute only needed, authorized requests. Continue only with a real cursor accepted by that same tool. Reuse supplied materials without fresh calls when sufficient.
4. Align object, units and filters before interpretation. Mark absent values unknown and separate source records from client inferences.

## Evidence columns

Chain / contract | Token ID | Record type | Metadata source | Observation time | Missing context

## Deliverable

An NFT/collection evidence table with identity and metadata gaps.

## Stop conditions

Stop on missing required input, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID; do not retry to conceal an empty sample.

## Domain scope

 Read NFT token metadata, a contract's token sample and ownership records on the configured network. Match contract, token, chain context and page tokens. Metadata/ownership do not grant media rights or establish trading activity; no minting or transfers.
