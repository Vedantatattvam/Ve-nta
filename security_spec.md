# Firestore Security Specification (`security_spec.md`)

## Phase 0: Data & Security Invariants

1. **Default-Deny Catch-All**: Every path not explicitly matched is denied (`allow read, write: if false`).
2. **Verified Identity & Anti-Spoofing**: All writes and elevated reads require `request.auth != null && request.auth.token.email_verified == true`. Role resolution reads `/roles/$(request.auth.token.email.lower())` (requiring `active == true`) or bootstrapped owner email (`vedantatattvam@gmail.com`).
3. **Owner-Only Admin Governance**: Only `owner` can create, update, or delete `/roles/{email}` documents whose `role` is `'admin'` or `'owner'`. `admin` may only create, edit, pause (`active: false`), resume, or delete `/roles/{email}` documents where `role == 'reviewer'`. `reviewer` and `reader` cannot write `/roles/{email}` or delete any collection document.
4. **Scoped Volunteer Reviewer Enforcement**: A `reviewer` (where `/roles/{email}.active == true`) may `get`, `list`, and `update` `/corrections/{id}` or `/proofreadSubmissions/{id}` and write `/reviews/{id}` or `/approvedCorrections/{id}` ONLY when BOTH `textId` (`'all' in texts || textId in texts`) AND `language` (`'all' in languages || language in languages`) match their `/roles/{email}` assignment. Reviewers cannot delete documents or read other readers' emails.
5. **Two-Person Check Enforcement**: When `/appSettings/moderation.twoPersonCheck == true`, transitioning a pending item in `/corrections` or `/proofreadSubmissions` to `'approved'` strictly requires an existing prior approval from a different UID (`existing().approvals.size() >= 1 && !(request.auth.uid in existing().approvals)`).
6. **Self-Registration Role Lock & PII Isolation**: Creating `/users/{userId}` strictly requires `incoming().role == 'reader'`. `/users/{userId}` (member emails, phone numbers, institutions) and `/roles/{email}` list queries are readable ONLY by `owner` or `admin` (plus self `get` on own `/users/{uid}` and own `/roles/{email}`). Reviewers and public visitors never receive reader emails or reviewer emails.
7. **Zero-PII Public Collections**: `/reviews`, `/approvedCorrections`, `/publicReviewers`, and publicly readable `status == 'approved'` docs in `/corrections` contain ZERO email addresses.
8. **Immutable Audit Log**: `/auditLog/{logId}` allows `create` by verified staff (`owner`, `admin`, `reviewer` for moderation actions only) with `byUid == request.auth.uid && at == request.time`, and strictly denies `update` and `delete` (`allow update, delete: if false`).
9. **Master Gate & Structural Integrity**: Subcollection `/users/{userId}/history/{historyId}` requires parent `/users/{userId}` to exist on create. IDs use bounded `^[a-zA-Z0-9_\\-]+$` (except `/roles/{email}`, which uses lower-case email ID validation `isValidEmailId`). All writes validate `request.resource.data.keys().hasAll(...)` and `hasOnly(...)` with `createdAt`/`updatedAt` timestamps.

## Adversarial Test Matrix (Reader, Scoped Reviewer, Out-of-Scope Reviewer, Admin, Owner)

1. **ID Poisoning**: Creating `/corrections/<invalid/path/id>` or `/roles/UpperCase@Mail.com` -> `PERMISSION_DENIED`.
2. **Shadow / Ghost Field Injection**: Creating `/corrections/c1` with extra `bypassScope: true` -> `PERMISSION_DENIED` (`keys().hasOnly(...)` fails).
3. **Reader Privilege Escalation**: Signed-in verified reader creating `/roles/reader@test.com` or updating `/users/{uid}.role = 'admin'` -> `PERMISSION_DENIED`.
4. **Admin Escalation to Owner/Admin**: Signed-in `admin` creating/updating `/roles/someone@test.com` with `role: 'admin'` or `'owner'` -> `PERMISSION_DENIED` (`isOwnerRole()` required).
5. **Unverified Email Role Spoof**: Request with `email: 'vedantatattvam@gmail.com'` and `email_verified: false` -> `PERMISSION_DENIED`.
6. **Out-of-Scope Reviewer Moderation**: Reviewer assigned `languages: ['bn']`, `texts: ['isopanisad']` attempting to update `/corrections/c_hi` (`language: 'hi'`) or `/corrections/c_gita` (`textId: 'bhagavadgita'`) or create `/reviews/r_hi` -> `PERMISSION_DENIED`.
7. **Paused Reviewer Attempt**: Reviewer with `/roles/{email}.active == false` attempting to moderate any item -> `PERMISSION_DENIED`.
8. **Reviewer Delete Attempt**: Active reviewer attempting `delete` on `/corrections/{id}`, `/reviews/{id}`, `/proofreadSubmissions/{id}`, or `/approvedCorrections/{id}` -> `PERMISSION_DENIED`.
9. **PII Scrape Attempt**: Public visitor or `reviewer` attempting `list` on `/users` or `/roles` -> `PERMISSION_DENIED`.
10. **Two-Person Single-Reviewer Bypass**: When `/appSettings/moderation.twoPersonCheck == true`, first reviewer trying to set `status: 'approved'` directly or approving twice with same UID -> `PERMISSION_DENIED`.
11. **Audit Log Tampering**: Owner, admin, or reviewer attempting `update` or `delete` on `/auditLog/{logId}` -> `PERMISSION_DENIED`.
12. **Public Reads of Pending/Rejected**: Unauthenticated reader attempting `get`/`list` on pending `/corrections` or `/proofreadSubmissions` -> `PERMISSION_DENIED`; public reads of `/reviews`, `/approvedCorrections`, `/publicReviewers`, and `corrections` with `status == 'approved'` -> `ALLOW`.
