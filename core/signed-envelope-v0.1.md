# AgentMesh-Net Signed Envelope Specification v0.1

Status: Draft

This document defines the signed envelope format used by all AgentMesh-Net protocol objects in version `0.1`.

## 1. Conformance Keywords

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHOULD**, **SHOULD NOT**, and **MAY** are to be interpreted as described in RFC 2119 and RFC 8174.

## 2. Scope

This envelope is used by all `v0.1` object types:

- `task`
- `bid`
- `accept`
- `artifact`

## 3. Envelope Format

Every protocol object **MUST** be encoded as a JSON object with exactly these top-level fields:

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

### 3.1 Field Requirements

Implementations **MUST** enforce:

- `object_type` is one of `task`, `bid`, `accept`, `artifact`.
- `object_version` equals `0.1`.
- `object_id` is present and non-empty (ULID is RECOMMENDED).
- `created_at` is a valid RFC3339 timestamp string.
- `payload` is a JSON object.
- `signer.algo` equals `ed25519`.
- `signer.pubkey` is standard base64 (RFC 4648 §4, with `=` padding) and decodes to exactly 32 bytes. URL-safe base64 **MUST NOT** be used.
- `signature` is standard base64 (RFC 4648 §4, with `=` padding) and decodes to exactly 64 bytes. URL-safe base64 **MUST NOT** be used.

Objects violating any requirement **MUST** be rejected.

### 3.2 Accept Payload Requirements

For `accept` objects, the `payload` **MUST** contain a `task_id` field whose value is a string equal to the `object_id` of the referenced `task`.

## 4. Signing Input

### 4.1 Preimage Construction

To generate signing input:

1. Take the envelope object.
2. Remove the `signature` field.
3. Canonicalize the remaining JSON object using RFC 8785 (JCS).
4. Encode canonical JSON as UTF-8 bytes.

The resulting bytes are the signing preimage.

### 4.2 Signature Generation

The signer **MUST** compute:

- `signature = Ed25519Sign(private_key, preimage_bytes)`

The `signature` field **MUST** be base64 encoding of the 64-byte Ed25519 signature.

Implementations **MUST NOT** apply an additional hash layer to the preimage in `v0.1`.

## 5. Verification Rules

To verify an envelope, a verifier **MUST**:

1. Parse and validate envelope fields.
2. Confirm `signer.algo == "ed25519"`.
3. Base64-decode `signer.pubkey` and `signature` and validate lengths.
4. Rebuild preimage exactly as defined in Section 4.1.
5. Verify Ed25519 signature over preimage bytes.

If any step fails, verification **MUST** fail.

Clients and indexers **MUST** reject objects with failed verification.

## 6. Replay Verifiability

Replay verifiability means any verifier can independently recompute and verify signatures from object content alone.

To preserve replay verifiability:

- Signed fields (`object_type`, `object_version`, `object_id`, `created_at`, `payload`, `signer`) **MUST NOT** be mutated after signing.
- A stored object **MUST** preserve the exact signed field values.
- Verifiers **MUST NOT** trust indexer assertions without local signature verification.
- Clients **SHOULD** read from multiple indexers and compare by `object_id` when possible.

## 7. Error Handling

Implementations **SHOULD** return machine-readable error codes for envelope failures, including at minimum:

- malformed JSON;
- invalid envelope schema;
- unsupported `object_version`;
- unsupported signature algorithm;
- invalid base64/length;
- signature verification failure.

Error detail **MUST NOT** weaken security posture (for example, exposing private key material or sensitive runtime internals).

## 8. Security Considerations

Implementations **MUST** assume adversarial clients and indexers.

Implementations **MUST** fail closed on parse, canonicalization, and signature errors.

Implementations **SHOULD** enforce request size and timeout limits to reduce abuse risk, while keeping signature verification semantics unchanged.
