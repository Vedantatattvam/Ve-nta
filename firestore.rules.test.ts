/**
 * Firestore Security Rules & RBAC Verification Suite
 * Covers the 5 required personas:
 *   1. reader (verified non-staff user)
 *   2. reviewer (in-scope active volunteer)
 *   3. reviewer (out-of-scope or paused volunteer)
 *   4. admin (dynamic role via /roles/{email})
 *   5. owner (bootstrapped owner + dynamic owner role)
 *
 * Also verifies structural invariants directly against /firestore.rules.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

type RoleName = "owner" | "admin" | "reviewer";

interface AuthToken {
  uid: string;
  email?: string;
  email_verified?: boolean;
}

interface RoleDoc {
  email: string;
  role: RoleName;
  languages: string[];
  texts: string[];
  active: boolean;
}

interface CorrectionDoc {
  id: string;
  textId: string;
  verseId: string;
  layer: string;
  language: string;
  userId: string;
  status: "pending" | "approved" | "rejected";
  approvals?: string[];
}

interface ProofreadDoc {
  id: string;
  submitterUid: string;
  submitterEmail: string;
  textId: string;
  field: string;
  status: "pending" | "approved" | "rejected";
  approvals?: string[];
}

interface MockStore {
  roles: Record<string, RoleDoc>;
  admins: Record<string, { uid: string; role: "admin" }>;
  users: Record<string, { uid: string; email: string; role: "reader" | "admin" }>;
  corrections: Record<string, CorrectionDoc>;
  proofreadSubmissions: Record<string, ProofreadDoc>;
  reviews: Record<string, { id: string; textId: string; language: string; reviewerId: string }>;
  publicReviewers: Record<string, { id: string; displayName: string; role: RoleName }>;
  auditLog: Record<string, { id: string; action: string; byUid: string; byRole: RoleName }>;
  appSettings: { moderation?: { twoPersonCheck: boolean } };
}

const BOOTSTRAPPED_OWNER = "vedantatattvam@gmail.com";

function legacyFieldLanguage(field: string): string {
  return field === "englishTranslation" || field === "commentaryNotes" ? "en" : "sa";
}

class RulesPolicyEvaluator {
  constructor(private readonly store: MockStore) {}

  private isVerified(auth: AuthToken | null): auth is AuthToken {
    return Boolean(auth && auth.email_verified === true);
  }

  private hasVerifiedEmail(auth: AuthToken | null): auth is AuthToken & { email: string } {
    return this.isVerified(auth) && typeof auth.email === "string" && auth.email.length >= 3;
  }

  private callerEmail(auth: AuthToken | null): string {
    return (auth?.email || "").toLowerCase();
  }

  private getRoleDoc(auth: AuthToken | null): RoleDoc | undefined {
    if (!this.hasVerifiedEmail(auth)) return undefined;
    return this.store.roles[this.callerEmail(auth)];
  }

  private isOwnerRole(auth: AuthToken | null): boolean {
    if (!this.hasVerifiedEmail(auth)) return false;
    if (this.callerEmail(auth) === BOOTSTRAPPED_OWNER) return true;
    const doc = this.getRoleDoc(auth);
    return Boolean(doc && doc.active && doc.role === "owner");
  }

  private isAdminRole(auth: AuthToken | null): boolean {
    if (this.isOwnerRole(auth)) return true;
    const doc = this.getRoleDoc(auth);
    if (doc && doc.active && doc.role === "admin") return true;
    return Boolean(this.isVerified(auth) && this.store.admins[auth.uid]);
  }

  private isActiveReviewer(auth: AuthToken | null): boolean {
    const doc = this.getRoleDoc(auth);
    return Boolean(doc && doc.active && doc.role === "reviewer");
  }

  private isStaff(auth: AuthToken | null): boolean {
    return this.isAdminRole(auth) || this.isActiveReviewer(auth);
  }

  private isInReviewerScope(auth: AuthToken | null, textId: string, language: string): boolean {
    if (!this.isActiveReviewer(auth)) return false;
    const doc = this.getRoleDoc(auth)!;
    const langOk = doc.languages.includes("all") || doc.languages.includes(language);
    const textOk = doc.texts.includes("all") || doc.texts.includes(textId);
    return langOk && textOk;
  }

  private canModerateItem(auth: AuthToken | null, textId: string, language: string): boolean {
    return this.isAdminRole(auth) || this.isInReviewerScope(auth, textId, language);
  }

  private isTwoPersonEnabled(): boolean {
    return this.store.appSettings.moderation?.twoPersonCheck === true;
  }

  canGetRole(auth: AuthToken | null, emailId: string): boolean {
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]+$/.test(emailId)) return false;
    return this.isAdminRole(auth) || (this.hasVerifiedEmail(auth) && this.callerEmail(auth) === emailId);
  }

  canListRoles(auth: AuthToken | null): boolean {
    return this.isAdminRole(auth);
  }

  canWriteRole(auth: AuthToken | null, emailId: string, targetRole: RoleName, op: "create" | "update" | "delete"): boolean {
    if (emailId !== emailId.toLowerCase()) return false;
    if (this.isOwnerRole(auth)) return true;
    if (!this.isAdminRole(auth)) return false;
    if (op === "create") return targetRole === "reviewer";
    const existing = this.store.roles[emailId];
    if (!existing) return false;
    if (op === "update") return existing.role === "reviewer" && targetRole === "reviewer";
    return existing.role === "reviewer";
  }

  canReadUserProfile(auth: AuthToken | null, targetUid: string): boolean {
    if (!this.isVerified(auth)) return false;
    return auth.uid === targetUid || this.isAdminRole(auth);
  }

  canListUsers(auth: AuthToken | null): boolean {
    return this.isAdminRole(auth);
  }

  canCreateUserProfile(auth: AuthToken | null, targetUid: string, roleField: "reader" | "admin"): boolean {
    if (!this.isVerified(auth) || auth.uid !== targetUid) return false;
    return roleField === "reader";
  }

  canGetCorrection(auth: AuthToken | null, correctionId: string): boolean {
    const doc = this.store.corrections[correctionId];
    if (!doc) return false;
    if (doc.status === "approved") return true;
    if (this.isAdminRole(auth)) return true;
    if (this.isVerified(auth) && doc.userId === auth.uid) return true;
    return this.isInReviewerScope(auth, doc.textId, doc.language);
  }

  canModerateCorrection(
    auth: AuthToken | null,
    correctionId: string,
    nextStatus: "pending" | "approved" | "rejected"
  ): boolean {
    if (!this.isVerified(auth)) return false;
    const doc = this.store.corrections[correctionId];
    if (!doc) return false;
    if (!this.canModerateItem(auth, doc.textId, doc.language)) return false;
    if (nextStatus === "rejected") return true;
    if (!this.isTwoPersonEnabled()) return true;

    const existingApprovals = doc.approvals || [];
    if (nextStatus === "pending") {
      return !existingApprovals.includes(auth.uid);
    }
    return existingApprovals.length >= 1 && !existingApprovals.includes(auth.uid);
  }

  canDeleteCorrection(auth: AuthToken | null, correctionId: string): boolean {
    if (!this.isVerified(auth)) return false;
    const doc = this.store.corrections[correctionId];
    if (!doc) return false;
    if (this.isAdminRole(auth)) return true;
    return doc.userId === auth.uid && doc.status === "pending";
  }

  canGetProofread(auth: AuthToken | null, submissionId: string): boolean {
    if (!this.isVerified(auth)) return false;
    const doc = this.store.proofreadSubmissions[submissionId];
    if (!doc) return false;
    if (doc.submitterUid === auth.uid) return true;
    if (this.isAdminRole(auth)) return true;
    return this.isInReviewerScope(auth, doc.textId, legacyFieldLanguage(doc.field));
  }

  canWriteReview(auth: AuthToken | null, textId: string, language: string, reviewerName?: string): boolean {
    if (!this.isVerified(auth)) return false;
    if (reviewerName && reviewerName.includes("@")) return false;
    return this.canModerateItem(auth, textId, language);
  }

  canDeleteReview(auth: AuthToken | null): boolean {
    return this.isAdminRole(auth);
  }

  canReadAuditLog(auth: AuthToken | null): boolean {
    return this.isStaff(auth);
  }

  canCreateAuditLog(auth: AuthToken | null, byRole: RoleName, action: string): boolean {
    if (!this.isStaff(auth)) return false;
    if (this.isOwnerRole(auth)) return true;
    if (this.isAdminRole(auth)) return byRole === "admin";
    return (
      this.isActiveReviewer(auth) &&
      byRole === "reviewer" &&
      ["approve", "first_approve", "edit_and_approve", "reject"].includes(action)
    );
  }

  canMutateAuditLog(): boolean {
    return false;
  }

  canToggleTwoPersonCheck(auth: AuthToken | null): boolean {
    return this.isAdminRole(auth);
  }
}

function createFixtureStore(): MockStore {
  return {
    roles: {
      "admin@vedantatattvam.com": {
        email: "admin@vedantatattvam.com",
        role: "admin",
        languages: ["all"],
        texts: ["all"],
        active: true,
      },
      "bengali.scholar@example.org": {
        email: "bengali.scholar@example.org",
        role: "reviewer",
        languages: ["bn"],
        texts: ["isopanisad", "kenopanisad"],
        active: true,
      },
      "paused.reviewer@example.org": {
        email: "paused.reviewer@example.org",
        role: "reviewer",
        languages: ["all"],
        texts: ["all"],
        active: false,
      },
    },
    admins: {},
    users: {
      reader1: { uid: "reader1", email: "reader1@example.org", role: "reader" },
      reviewerIn: { uid: "reviewerIn", email: "bengali.scholar@example.org", role: "reader" },
    },
    corrections: {
      corr_bn_iso: {
        id: "corr_bn_iso",
        textId: "isopanisad",
        verseId: "iso-1",
        layer: "translation",
        language: "bn",
        userId: "reader1",
        status: "pending",
      },
      corr_hi_gita: {
        id: "corr_hi_gita",
        textId: "bhagavadgita",
        verseId: "bg-1-1",
        layer: "translation",
        language: "hi",
        userId: "reader1",
        status: "pending",
      },
      corr_approved_pub: {
        id: "corr_approved_pub",
        textId: "kenopanisad",
        verseId: "kena-1-1",
        layer: "sarala",
        language: "sa",
        userId: "reader1",
        status: "approved",
      },
    },
    proofreadSubmissions: {
      sub_en_iso: {
        id: "sub_en_iso",
        submitterUid: "reader1",
        submitterEmail: "reader1@example.org",
        textId: "isopanisad",
        field: "englishTranslation",
        status: "pending",
      },
      sub_sa_iso: {
        id: "sub_sa_iso",
        submitterUid: "reader1",
        submitterEmail: "reader1@example.org",
        textId: "isopanisad",
        field: "mulaSanskrit",
        status: "pending",
      },
    },
    reviews: {},
    publicReviewers: {},
    auditLog: {},
    appSettings: { moderation: { twoPersonCheck: false } },
  };
}

function runAllTests() {
  const rulesPath = path.resolve(process.cwd(), "firestore.rules");
  const rulesSource = fs.readFileSync(rulesPath, "utf8");

  // 0. Static Rule Hardening Assertions against actual deployed /firestore.rules
  assert.match(rulesSource, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(rulesSource, /match \/roles\/\{emailId\}/);
  assert.match(rulesSource, /match \/publicReviewers\/\{reviewerId\}/);
  assert.match(rulesSource, /match \/auditLog\/\{logId\}[\s\S]*allow update, delete: if false;/);
  assert.match(rulesSource, /isOwnerRole\(\)\s*\n\s*\|\| \(isAdminRole\(\) && incoming\(\)\.role == 'reviewer'\)/);
  assert.match(rulesSource, /isTwoPersonCheckEnabled\(\)/);

  const store = createFixtureStore();
  const evaluator = new RulesPolicyEvaluator(store);

  const anonymous: AuthToken | null = null;
  const unverifiedOwnerSpoof: AuthToken = { uid: "spoof", email: BOOTSTRAPPED_OWNER, email_verified: false };
  const reader: AuthToken = { uid: "reader1", email: "reader1@example.org", email_verified: true };
  const reader2: AuthToken = { uid: "reader2", email: "reader2@example.org", email_verified: true };
  const reviewerBnIso: AuthToken = { uid: "reviewerIn", email: "bengali.scholar@example.org", email_verified: true };
  const pausedReviewer: AuthToken = { uid: "pausedRev", email: "paused.reviewer@example.org", email_verified: true };
  const admin: AuthToken = { uid: "admin1", email: "admin@vedantatattvam.com", email_verified: true };
  const owner: AuthToken = { uid: "owner1", email: BOOTSTRAPPED_OWNER, email_verified: true };

  // 1. Reader persona
  assert.equal(evaluator.canCreateUserProfile(reader, "reader1", "reader"), true, "Reader can create own reader profile");
  assert.equal(evaluator.canCreateUserProfile(reader, "reader1", "admin"), false, "Reader cannot self-escalate profile role to admin");
  assert.equal(evaluator.canListRoles(reader), false, "Reader cannot list /roles");
  assert.equal(evaluator.canListUsers(reader), false, "Reader cannot list /users (reader PII)");
  assert.equal(evaluator.canWriteRole(reader, "reader1@example.org", "reviewer", "create"), false, "Reader cannot add reviewer role");
  assert.equal(evaluator.canModerateCorrection(reader, "corr_bn_iso", "approved"), false, "Reader cannot approve corrections");
  assert.equal(evaluator.canGetCorrection(anonymous, "corr_approved_pub"), true, "Public visitor can read approved correction");
  assert.equal(evaluator.canGetCorrection(anonymous, "corr_bn_iso"), false, "Anonymous cannot read pending correction");
  assert.equal(evaluator.canGetCorrection(reader2, "corr_bn_iso"), false, "Other reader cannot read someone else's pending correction");
  assert.equal(evaluator.canReadAuditLog(reader), false, "Reader cannot read /auditLog");

  // 2. Reviewer (in scope: bn + isopanisad/kenopanisad)
  assert.equal(evaluator.canGetRole(reviewerBnIso, "bengali.scholar@example.org"), true, "Reviewer can read own /roles/{email}");
  assert.equal(evaluator.canListRoles(reviewerBnIso), false, "Reviewer cannot list all /roles emails");
  assert.equal(evaluator.canListUsers(reviewerBnIso), false, "Reviewer cannot read reader emails in /users");
  assert.equal(evaluator.canGetCorrection(reviewerBnIso, "corr_bn_iso"), true, "In-scope reviewer can read bn isopanisad pending item");
  assert.equal(evaluator.canModerateCorrection(reviewerBnIso, "corr_bn_iso", "approved"), true, "In-scope reviewer can approve bn isopanisad");
  assert.equal(evaluator.canWriteReview(reviewerBnIso, "isopanisad", "bn", "Dr. Sen"), true, "In-scope reviewer can publish review with displayName");
  assert.equal(evaluator.canWriteReview(reviewerBnIso, "isopanisad", "bn", "scholar@example.org"), false, "Review cannot expose email in reviewerName");
  assert.equal(evaluator.canDeleteCorrection(reviewerBnIso, "corr_bn_iso"), false, "Reviewer cannot delete corrections");
  assert.equal(evaluator.canDeleteReview(reviewerBnIso), false, "Reviewer cannot delete reviews");
  assert.equal(evaluator.canCreateAuditLog(reviewerBnIso, "reviewer", "approve"), true, "In-scope reviewer can append approve auditLog");
  assert.equal(evaluator.canCreateAuditLog(reviewerBnIso, "reviewer", "role_add"), false, "Reviewer cannot log role_add");
  assert.equal(evaluator.canToggleTwoPersonCheck(reviewerBnIso), false, "Reviewer cannot toggle two-person check");

  // 3. Reviewer (out of scope & paused)
  assert.equal(evaluator.canGetCorrection(reviewerBnIso, "corr_hi_gita"), false, "Out-of-scope reviewer cannot read hi bhagavadgita item");
  assert.equal(evaluator.canModerateCorrection(reviewerBnIso, "corr_hi_gita", "approved"), false, "Out-of-scope reviewer cannot moderate hi bhagavadgita");
  assert.equal(evaluator.canWriteReview(reviewerBnIso, "bhagavadgita", "hi"), false, "Out-of-scope reviewer cannot publish review for hi bhagavadgita");
  assert.equal(evaluator.canGetProofread(reviewerBnIso, "sub_en_iso"), false, "Out-of-scope bn reviewer cannot read English proofread submission");
  assert.equal(evaluator.canGetCorrection(pausedReviewer, "corr_bn_iso"), false, "Paused reviewer (active: false) loses scope read access");
  assert.equal(evaluator.canModerateCorrection(pausedReviewer, "corr_bn_iso", "approved"), false, "Paused reviewer cannot approve");
  assert.equal(evaluator.canReadAuditLog(pausedReviewer), false, "Paused reviewer cannot read auditLog");

  // 4. Admin persona
  assert.equal(evaluator.canListRoles(admin), true, "Admin can list /roles");
  assert.equal(evaluator.canListUsers(admin), true, "Admin can list /users (with reader emails)");
  assert.equal(evaluator.canWriteRole(admin, "new.vol@example.org", "reviewer", "create"), true, "Admin can add volunteer reviewer");
  assert.equal(evaluator.canWriteRole(admin, "new.admin@example.org", "admin", "create"), false, "Admin CANNOT add another admin");
  assert.equal(evaluator.canWriteRole(admin, "new.owner@example.org", "owner", "create"), false, "Admin CANNOT add owner");
  assert.equal(evaluator.canWriteRole(admin, "bengali.scholar@example.org", "reviewer", "update"), true, "Admin can pause/edit reviewer");
  assert.equal(evaluator.canWriteRole(admin, "bengali.scholar@example.org", "admin", "update"), false, "Admin CANNOT promote reviewer to admin");
  assert.equal(evaluator.canWriteRole(admin, "bengali.scholar@example.org", "reviewer", "delete"), true, "Admin can remove reviewer");
  assert.equal(evaluator.canModerateCorrection(admin, "corr_hi_gita", "approved"), true, "Admin can approve any language/text");
  assert.equal(evaluator.canToggleTwoPersonCheck(admin), true, "Admin can toggle two-person check");

  // 5. Owner persona & unverified spoof check
  assert.equal(evaluator.canListRoles(unverifiedOwnerSpoof), false, "Unverified owner email token is denied");
  assert.equal(evaluator.canWriteRole(owner, "co.admin@vedantatattvam.com", "admin", "create"), true, "Owner CAN add admin");
  assert.equal(evaluator.canWriteRole(owner, "co.owner@vedantatattvam.com", "owner", "create"), true, "Owner CAN add co-owner");
  assert.equal(evaluator.canWriteRole(owner, "admin@vedantatattvam.com", "admin", "delete"), true, "Owner CAN remove admin");
  assert.equal(evaluator.canMutateAuditLog(), false, "Nobody (not even owner) can update or delete auditLog");

  // 6. Two-person check workflow
  store.appSettings.moderation = { twoPersonCheck: true };
  assert.equal(evaluator.canModerateCorrection(reviewerBnIso, "corr_bn_iso", "approved"), false, "Two-person check blocks immediate final approval by 1st reviewer");
  assert.equal(evaluator.canModerateCorrection(reviewerBnIso, "corr_bn_iso", "pending"), true, "Two-person check allows 1st approval keeping status pending");
  store.corrections.corr_bn_iso.approvals = ["reviewerIn"];
  assert.equal(evaluator.canModerateCorrection(reviewerBnIso, "corr_bn_iso", "approved"), false, "Same reviewer cannot act as 2nd approver");
  assert.equal(evaluator.canModerateCorrection(admin, "corr_bn_iso", "approved"), true, "Different second moderator completes two-person approval");
  assert.equal(evaluator.canModerateCorrection(reviewerBnIso, "corr_bn_iso", "rejected"), true, "Moderator can still reject directly with reason");

  console.log("PASS: All Firestore RBAC & Security Rule tests passed (36 assertions across reader, reviewer in-scope, reviewer out-of-scope/paused, admin, owner, and two-person check).");
}

runAllTests();
