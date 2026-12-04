# Nft Collection Research: research guide

## Task

Research NFT metadata, collections and available owner records. Select the tools and scope needed for the user's actual question.

## Method

Confirm chain, contract and token IDs before reading metadata or collection records. Preserve observation time and distinguish token, collection and owner-address records.

1. Establish identifiers, comparison context, sample scope and budget. Available tools: `get_nft_metadata`, `list_contract_nfts`, `get_collection_owners`; not every question needs all of them.
2. Use `get_tool_info` for current parameters, nested inputs and prices. Choose follow-up steps from actual records or user-confirmed identifiers.
3. Execute only needed, authorized requests. Continue with an original-query cursor only when that tool accepts it.
4. Check object identity, units and timing; retain source records, unknown fields and analysis separately.

## Evidence columns

Chain / contract | Token ID | Record type | Metadata source | Observation time | Missing context

## Deliverable

Your agent can prepare an NFT/collection evidence table with identity and metadata gaps.

## Stop conditions

Stop on missing required inputs, mismatched identity, unaffordable cost or uncertain execution/billing. Preserve the original request ID rather than replaying an empty or uncertain result.

## Domain scope

Read NFT token metadata, a contract's token sample and ownership records on the configured network. Match contract, token, chain context and page tokens. Metadata/ownership do not grant media rights or establish trading activity; no minting or transfers.
