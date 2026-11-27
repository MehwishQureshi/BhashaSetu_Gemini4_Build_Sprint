# BhashaSetu Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Default Deny:** Any path not explicitly matched is denied for all reads and writes.
2. **PII Isolation:** `/users/{userId}` contains private preferences and optional email; only the authenticated owner (`request.auth.uid == userId`) may read, create, update, or delete their own record. Listing `/users` is strictly forbidden.
3. **Master Gate & Ownership:** Every subcollection under `/users/{userId}/...` (`bookmarks`, `conversations`, `documents`, `eligibilityAssessments`) requires `request.auth.uid == userId`, `incoming().userId == request.auth.uid`, and `exists(/databases/$(database)/documents/users/$(userId))` on creation.
4. **Nested Master Gate:** Every message under `/users/{userId}/conversations/{conversationId}/messages/{messageId}` requires the parent conversation document to exist and belong to `userId`.
5. **Immutable Identity & Server Timestamps:** `uid`, `userId`, `conversationId`, and `createdAt` cannot be modified after creation. `createdAt == request.time` on create; `updatedAt == request.time` on update.
6. **Verified Schemes Catalog Integrity:** `/schemes/{schemeId}` is public read-only for citizens; only verified admins (`request.auth.token.email_verified == true` and authorized admin identity) can write.
7. **Volumetric & Array Guards:** Every string field enforces strict `.size()` bounds matching `firebase-blueprint.json`, every document ID matches `^[a-zA-Z0-9_\-]+$` with max length 128, and every list enforces `.size() <= MAX` plus type checking.
8. **Secure List Queries:** Every `allow list` rule on user-owned subcollections explicitly checks `resource.data.userId == request.auth.uid` without `get()` calls.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return `PERMISSION_DENIED`)

1. **Identity Spoofing on Profile Create:** User `uidA` attempts to create `/users/uidB` or sets `uid: "uidB"` inside `/users/uidA`.
2. **Shadow Field Injection (Ghost Field):** User `uidA` creates `/users/uidA` with extra field `isAdmin: true` or `role: "superadmin"`.
3. **PII Cross-User Read:** User `uidB` attempts `get` on `/users/uidA` or `list` on `/users`.
4. **Orphaned Bookmark Create:** User `uidA` creates `/users/uidA/bookmarks/pm-kisan` before `/users/uidA` exists.
5. **Timestamp Forgery:** User `uidA` creates `/users/uidA/conversations/conv1` with backdated client timestamp instead of `request.time`.
6. **Immutable Field Tampering:** User `uidA` updates `/users/uidA` attempting to alter `createdAt` or `uid`.
7. **Value Poisoning on Update:** User `uidA` updates `/users/uidA` setting `preferredLanguage: "fr"` (not in `["en", "hi", "kn"]`) or `displayName` > 120 chars.
8. **Oversized ID Poisoning:** User `uidA` creates `/users/uidA/documents/<200-char-invalid-id!@#>` violating `isValidId()`.
9. **Array Flooding (Denial of Wallet):** User `uidA` creates `/users/uidA/documents/doc1` with `importantInformation` array containing 100 items (limit is 25).
10. **Unauthorized Scheme Modification:** Standard signed-in citizen attempts to write `/schemes/fake-scheme` with fabricated URLs.
11. **Admin Email Spoofing:** Unverified account (`email_verified: false`) matching admin email attempts to write `/schemes/pm-kisan`.
12. **Orphaned Message Creation:** User `uidA` attempts to insert a message into `/users/uidA/conversations/nonexistent/messages/m1` where parent conversation does not exist.
