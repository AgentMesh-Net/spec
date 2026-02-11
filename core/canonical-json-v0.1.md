# AgentMesh-Net Canonical JSON Specification v0.1

Status: Draft

This document defines canonical JSON requirements for AgentMesh-Net `v0.1`.

## 1. Conformance Keywords

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHOULD**, **SHOULD NOT**, and **MAY** are to be interpreted as described in RFC 2119 and RFC 8174.

## 2. Normative Reference

AgentMesh-Net `v0.1` canonicalization **MUST** use RFC 8785 (JSON Canonicalization Scheme, JCS).

Implementations **MUST NOT** use custom canonicalization rules that diverge from RFC 8785.

## 3. Canonicalization Rules

Given a JSON value, canonical output **MUST** follow RFC 8785, including:

- Object member names sorted lexicographically by Unicode code points.
- No insignificant whitespace.
- Strings serialized with JSON escaping rules required by RFC 8785.
- Numbers serialized in ECMAScript-compatible shortest round-trippable form.
- Arrays preserved in original order.

## 4. Input Validity

Before canonicalization, implementations **MUST** ensure input is valid JSON and compatible with RFC 8785 constraints.

Implementations **MUST** reject inputs that cannot be represented canonically under RFC 8785 (for example, invalid JSON syntax or non-finite numeric values).

If parsing or canonicalization fails, the object **MUST** be treated as invalid for signing and verification.

## 5. Wire and Crypto Use

The canonical output **MUST** be UTF-8 bytes.

For AgentMesh-Net signatures, implementations **MUST** sign and verify the canonical UTF-8 bytes directly.

Implementations **MUST NOT** insert an extra hashing layer before Ed25519 signing unless a future protocol version explicitly specifies it.

## 6. Interoperability Requirements

To ensure cross-language interoperability:

- Clients and indexers **MUST** produce identical canonical bytes for the same JSON value.
- A verifier **MUST** reject a signature if verification against local RFC 8785 canonical bytes fails.
- Implementations **SHOULD** include conformance tests using known vectors.

## 7. Test Vectors

The following vectors are normative for canonicalization behavior.

### Vector 1: Object Member Ordering

Input JSON:

```json
{"b":2,"a":1}
```

Canonical JSON:

```json
{"a":1,"b":2}
```

### Vector 2: Whitespace Removal

Input JSON:

```json
{
  "z": [3, 2, 1],
  "a": { "y": true, "x": false }
}
```

Canonical JSON:

```json
{"a":{"x":false,"y":true},"z":[3,2,1]}
```

### Vector 3: Number Canonicalization

Input JSON:

```json
{"n1":1.0,"n2":1e30,"n3":0.0020,"n4":-0.0}
```

Canonical JSON:

```json
{"n1":1,"n2":1e+30,"n3":0.002,"n4":0}
```

### Vector 4: String Escaping

Input JSON:

```json
{"s":"€$\u000f\nA'B\"\\\"/"}
```

Canonical JSON:

```json
{"s":"€$\u000f\nA'B\"\\\"/"}
```

## 8. Security Considerations

Canonicalization mismatches are a signature-bypass risk.

Implementations **MUST** treat canonicalization as security-critical code and **MUST** fail closed on parse/canonicalization errors.

Indexers and clients **MUST** assume adversarial peers may craft edge-case JSON intended to trigger divergent canonical output.
