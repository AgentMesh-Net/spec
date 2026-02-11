# AgentMesh-Net Indexer Specification v0.1

Status: Draft

This document defines normative requirements for an AgentMesh-Net indexer in protocol version `0.1`.

## 1. Conformance Keywords

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHOULD**, **SHOULD NOT**, and **MAY** in this document are to be interpreted as described in RFC 2119 and RFC 8174.

## 2. Scope

This specification defines indexer behavior for:

- accepting and storing signed protocol objects;
- verifying cryptographic integrity of all submitted objects;
- exposing query APIs over indexed objects.

Protocol `v0.1` includes exactly four object types:

- `task`
- `bid`
- `accept`
- `artifact`

This specification is limited to indexing and retrieval. It does not define task execution, payment, escrow, or on-chain settlement.

## 3. Indexer Role and Trust Model

An indexer is a routing and query service for signed objects.

An indexer:

- **MUST** verify object signatures before accepting writes.
- **MUST NOT** execute tasks.
- **MUST NOT** custody user funds.
- **MUST NOT** hold client private keys.
- **MUST NOT** be treated as an authority over object validity beyond signature and schema checks defined here.

Clients are expected to verify signatures locally and treat indexer responses as untrusted input.

## 4. Common Object Envelope

All persisted objects **MUST** use the protocol signed envelope:

```json
{
  "object_type": "task|bid|accept|artifact",
  "object_version": "0.1",
  "object_id": "string",
  "created_at": "RFC3339 timestamp",
  "payload": {},
  "signer": {
    "algo": "ed25519",
    "pubkey": "base64-encoded 32 bytes"
  },
  "signature": "base64-encoded 64 bytes"
}
```

### 4.1 Envelope Requirements

On write endpoints, an indexer **MUST** enforce:

- `object_type` is present and one of `task`, `bid`, `accept`, `artifact`.
- `object_version` is present and equals `0.1`.
- `object_id` is present and non-empty.
- `created_at` is present and valid RFC3339 timestamp.
- `payload` is present and is a JSON object.
- `signer.algo` is present and equals `ed25519`.
- `signer.pubkey` is valid base64 and decodes to exactly 32 bytes.
- `signature` is valid base64 and decodes to exactly 64 bytes.

If any requirement fails, the indexer **MUST** reject the object.

## 5. Signature Verification

### 5.1 Canonicalization and Algorithm

For every submitted object, an indexer **MUST**:

1. Remove the `signature` field from the envelope and canonicalize the remaining object using RFC 8785 JSON Canonicalization Scheme (JCS), as defined in `core/signed-envelope-v0.1.md` §4.1.
2. Verify signature using `ed25519` over the resulting canonical JSON bytes directly.

The indexer **MUST NOT** apply any additional hashing layer before signature verification.

### 5.2 Verification Outcome

- If signature verification fails, the indexer **MUST** reject the object.
- If signature verification succeeds and all other checks pass, the indexer **MUST** accept the object (subject to duplicate handling rules).

## 6. Object-Specific Validation

### 6.1 Type/Endpoint Match

For `POST /tasks`, `POST /bids`, `POST /accepts`, and `POST /artifacts`, the posted envelope `object_type` **MUST** match the endpoint resource.

Examples:

- `POST /tasks` accepts only `object_type == "task"`.
- `POST /accepts` accepts only `object_type == "accept"`.

Mismatched type **MUST** be rejected.

### 6.2 Accept Signer Constraint

For `accept` objects, the indexer **MUST** enforce:

- the `accept` `payload.task_id` identifies the referenced task (by `object_id`);
- the `accept` signer public key equals the signer public key of that referenced task.

If `payload.task_id` is missing or not a non-empty string, the indexer **MUST** reject the `accept` object.

If signer mismatch is detected, the indexer **MUST** reject the `accept` object.

If the referenced task cannot be found locally, the indexer **SHOULD** reject with a not-found style client error.

## 7. HTTP API Requirements

An indexer implementation **MUST** expose the following endpoints:

- `POST /tasks`
- `GET /tasks`
- `POST /bids`
- `GET /bids`
- `POST /accepts`
- `GET /accepts`
- `POST /artifacts`
- `GET /artifacts`
- `GET /indexer/info`

### 7.1 POST Semantics

For each POST endpoint:

- Request body **MUST** be one signed envelope object.
- On successful acceptance, response **MUST** be a success status (`200` or `201`).
- On invalid schema or signature, response **MUST** be `4xx`.
- On duplicate `object_id` conflict, response **SHOULD** be `409`.

Implementations **SHOULD** return a structured JSON error body with machine-readable `code` and human-readable `message`.

### 7.2 GET Semantics

For each GET endpoint:

- Response **MUST** be JSON.
- Returned objects **MUST** preserve original stored envelope fields.
- Implementations **MAY** support filtering and pagination.
- If pagination is supported, indexers **SHOULD** provide stable ordering and continuation parameters.

### 7.3 `/indexer/info`

`GET /indexer/info` **MUST** return JSON containing at least:

- indexer identity string;
- supported `object_version` values (including `0.1`);
- supported signature algorithm list (including `ed25519`).

Implementations **SHOULD** include implementation version and service timestamp.

## 8. Storage Requirements

The indexer **MUST** use persistent storage with at least:

- unique constraint on `object_id`;
- stored payload as JSONB (or equivalent typed JSON document);
- stored full envelope (including signer and signature).

PostgreSQL is the reference backend for `v0.1` and **SHOULD** be used by conformant reference implementations.

## 9. Determinism and Replay Verifiability

To preserve replay verification guarantees, indexers:

- **MUST NOT** mutate signed object fields after acceptance;
- **MUST** return signed objects byte-equivalent at the JSON value level (field values unchanged);
- **MUST** retain enough data for clients to re-run canonicalization and signature verification.

## 10. Security Requirements

Indexers **SHOULD** implement baseline abuse controls (rate limiting, body size limits, timeouts).

Such controls **MUST NOT** alter protocol validity rules defined in this document.

Transport security (TLS) **SHOULD** be enabled in production deployments.

## 11. Interoperability and Conformance

An indexer is `v0.1` compatible only if it satisfies this specification and passes applicable conformance tests.

Where this specification and a reference implementation diverge, this specification is authoritative.

## 12. Non-Goals in v0.1

The following are explicitly out of scope for indexers in `v0.1`:

- task execution and sandboxing;
- arbitration or artifact correctness evaluation;
- escrow, payment, or token transfers;
- private key management for clients.
