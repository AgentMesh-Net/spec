# AgentMesh-Net Client Specification v0.1

Status: Draft

This document defines normative requirements for an AgentMesh-Net client in protocol version `0.1`.

## 1. Conformance Keywords

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHOULD**, **SHOULD NOT**, and **MAY** are to be interpreted as described in RFC 2119 and RFC 8174.

## 2. Scope

This specification defines client behavior for:

- creating, signing, submitting, and retrieving protocol objects;
- local verification of all received objects;
- multi-indexer read/merge behavior.

Protocol `v0.1` includes exactly four object types:

- `task`
- `bid`
- `accept`
- `artifact`

This specification does not include execution, settlement, escrow, or payment logic.

## 3. Trust Model

Clients **MUST** treat indexers as untrusted transport/index services.

A client:

- **MUST** verify signatures locally on all received objects before use.
- **MUST NOT** rely solely on indexer acceptance as proof of validity.
- **SHOULD** read from multiple indexers and reconcile by `object_id`.

## 4. Object and Crypto Requirements

Clients **MUST** implement the common signed envelope defined in `core/signed-envelope-v0.1.md`.

Clients **MUST** use canonicalization rules defined in `core/canonical-json-v0.1.md`.

For `v0.1`, clients **MUST** use:

- signature algorithm: `ed25519`;
- canonicalization: RFC 8785 (JCS);
- signing input: canonical UTF-8 bytes of the envelope without `signature`;
- no additional hashing layer before signing or verification.

Clients **MUST** reject objects with:

- invalid envelope shape;
- unsupported `object_type` or `object_version`;
- invalid `signer.algo`;
- invalid base64 or incorrect key/signature lengths;
- failed signature verification.

## 5. Indexer Interaction

Clients **MUST** support indexer HTTP APIs:

- `POST /tasks`, `GET /tasks`
- `POST /bids`, `GET /bids`
- `POST /accepts`, `GET /accepts`
- `POST /artifacts`, `GET /artifacts`
- `GET /indexer/info`

### 5.1 Write Behavior

Clients **MUST** support writing to a configured primary indexer.

Clients **MAY** broadcast the same signed object to additional indexers.

For writes, clients **SHOULD** treat `200` and `201` as success and **SHOULD** handle `409` as duplicate object conflict.

If an indexer rejects an object, the client **MUST NOT** modify signed fields and resubmit as the same object; it **MUST** create a newly signed object when any signed field changes.

### 5.2 Read and Merge Behavior

Clients **MUST** support reading from multiple indexers.

When merging results from multiple indexers, clients **MUST** deduplicate by `object_id`.

If two objects share an `object_id` but differ in signed field values, the client **MUST** treat this as a conflict and **MUST NOT** silently pick one without policy.

Clients **SHOULD** surface conflicts to application logic with enough data for resolution.

## 6. Object-Specific Rules

### 6.1 Type Safety

Clients **MUST** enforce endpoint/object type alignment when submitting:

- `task` to `/tasks`
- `bid` to `/bids`
- `accept` to `/accepts`
- `artifact` to `/artifacts`

### 6.2 Accept Signer Rule

An `accept` object **MUST** contain `payload.task_id` equal to the `object_id` of the referenced `task`, as defined in `core/signed-envelope-v0.1.md` §3.2. The `accept` signer **MUST** equal the referenced `task` signer.

Clients creating `accept` objects **MUST** enforce both requirements prior to submission.

Clients receiving `accept` objects **MUST** verify both requirements locally when referenced task data is available.

## 7. Minimal State Flow

A conformant client **MUST** support the minimal `v0.1` lifecycle:

- `TaskSubmitted`
- `BidSubmitted`
- `Accepted`
- `ArtifactSubmitted`
- `Closed` (optional terminal state)

The client **MAY** implement additional internal states, but **MUST NOT** violate signed-object validity rules.

## 8. Replay Verifiability

Clients **MUST** preserve and process objects in a replay-verifiable way:

- verify from envelope content using local canonicalization and signature checks;
- avoid mutating signed fields after object creation;
- retain enough data to re-run verification in future sessions.

## 9. Error Handling and Security

Clients **SHOULD** produce machine-readable local error categories for:

- parse/canonicalization failures;
- signature verification failures;
- schema/version/algorithm mismatches;
- indexer transport/API failures;
- merge conflicts.

Clients **MUST** fail closed on cryptographic verification errors.

Clients **SHOULD** use TLS for indexer communication in production environments.

## 10. Interoperability and Conformance

A client is `v0.1` compatible only if it satisfies this specification and passes applicable conformance tests.

Where this specification and any reference implementation diverge, the protocol specifications are authoritative.

## 11. Non-Goals in v0.1

The following are out of scope for clients in `v0.1`:

- blockchain settlement or escrow interactions;
- payment or token transfer logic;
- private key delegation to indexers.
