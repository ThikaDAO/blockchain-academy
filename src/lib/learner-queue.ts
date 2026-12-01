/**
 * Derives a learner's work queue from data the dashboard already returns.
 *
 * A queue, not a mailbox: every entry is a *current* state of a module, so nothing
 * has to be stored and nothing has to be marked read. When the learner acts, the
 * commitment's status changes and the entry leaves.
 */

import { normalizeAssignmentStatus } from "./assignment-status";

export interface QueueCommitment {
  sltHash: string;
  status: string;
}

export interface QueueModule {
  sltHash: string;
  moduleCode?: string;
  title?: string;
}

export interface QueueEntry {
  id: string;
  title: string;
  meta: string;
  href: string;
  tone: "waiting" | "action";
}

export function getLearnerQueueEntries(
  courseId: string,
  commitments: QueueCommitment[],
  modules: QueueModule[],
): QueueEntry[] {
  const moduleByHash = new Map(modules.map((m) => [m.sltHash, m]));

  return commitments.flatMap((commitment): QueueEntry[] => {
    const courseModule = moduleByHash.get(commitment.sltHash);
    const status = normalizeAssignmentStatus(commitment.status);
    const base = courseModule?.moduleCode
      ? `/course/${courseId}/${courseModule.moduleCode}`
      : `/course/${courseId}`;
    const title = courseModule?.title ?? "Module";

    switch (status) {
      case "ASSIGNMENT_DENIED":
        return [
          {
            id: `${commitment.sltHash}-revise`,
            title: `${title}: revisions requested`,
            meta: "Your submission was sent back",
            href: `${base}/assignment`,
            tone: "action",
          },
        ];
      case "ASSIGNMENT_ACCEPTED":
        return [
          {
            id: `${commitment.sltHash}-claim`,
            title: `${title}: credential ready`,
            meta: "Accepted, claim it to record it on-chain",
            href: `${base}/assignment`,
            tone: "action",
          },
        ];
      case "PENDING_APPROVAL":
        return [
          {
            id: `${commitment.sltHash}-waiting`,
            title: `${title}: waiting on your instructor`,
            meta: "Submitted",
            href: base,
            tone: "waiting",
          },
        ];
      // Untouched, unknown and not-started modules are not work waiting on anyone.
      default:
        return [];
    }
  });
}
