# nft-collection-research-mcp: evidence brief

Write from collected outputs of `get_nft_metadata`, `list_contract_nfts`, `get_collection_owners` or supplied records. Do not fetch again merely to write.

## Deliverable

An NFT/collection evidence table with identity and metadata gaps.

## Contents

1. Research question: Research NFT metadata and collection records for a supplied contract.
2. Method and coverage: Confirm chain, contract and token IDs before reading metadata or collection records. Preserve observation time and distinguish token, collection and owner-address records. State which checks ran and which were skipped.
3. Evidence table: Chain / contract | Token ID | Record type | Metadata source | Observation time | Missing context.
4. Link observations to records; label hypotheses, counterexamples, missing fields and follow-up verification separately.
5. The client writes original prose and exports Markdown/CSV only with its file tools.

## Scope

 Read NFT token metadata, a contract's token sample and ownership records on the configured network. Match contract, token, chain context and page tokens. Metadata/ownership do not grant media rights or establish trading activity; no minting or transfers.
