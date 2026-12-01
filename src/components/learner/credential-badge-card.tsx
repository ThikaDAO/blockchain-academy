"use client";

import React from "react";
import { toast } from "sonner";

import { AndamioBadge } from "~/components/andamio/andamio-badge";
import { AndamioButton } from "~/components/andamio/andamio-button";
import { AndamioText } from "~/components/andamio/andamio-text";
import { ExternalLinkIcon, OnChainIcon } from "~/components/icons";
import {
  getBadgeEmbedSnippet,
  getCredentialBadgeUrls,
} from "~/lib/credential-badge";

export interface CredentialBadgeCardProps {
  /** Course NFT minting policy id, which is also the course identifier. */
  policyId: string;
  /** SLT credential hash for this awarded credential. */
  sltHash: string;
  courseTitle?: string;
}

/**
 * One earned credential, as the artifact rather than a row with an "Earned" badge.
 *
 * The artwork comes from the badge service; its two rings encode the policy id and
 * the SLT hash, so restyling it would break the proof. This component only frames
 * it and offers the two things a holder needs: a link to send someone, and a
 * snippet to paste.
 */
export function CredentialBadgeCard({
  policyId,
  sltHash,
  courseTitle,
}: CredentialBadgeCardProps) {
  const urls = getCredentialBadgeUrls(policyId, sltHash);

  if (!urls) return null;

  const handleCopyEmbed = async () => {
    const snippet = getBadgeEmbedSnippet(policyId, sltHash, courseTitle);
    if (!snippet) return;
    try {
      await navigator.clipboard.writeText(snippet);
      toast.success("Embed snippet copied");
    } catch {
      toast.error("Could not copy. Select the link instead.");
    }
  };

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4">
      <div className="flex items-center justify-between gap-2">
        <AndamioText variant="small" className="font-medium">
          {courseTitle ?? "Course credential"}
        </AndamioText>
        <AndamioBadge variant="secondary" className="gap-1 text-[10px]">
          <OnChainIcon className="h-3 w-3" />
          On chain
        </AndamioBadge>
      </div>

      {/* The artifact. Plain <img>: it is an SVG rendered elsewhere, and shipping
          it through the image optimizer would re-encode proof-bearing geometry. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={urls.svg}
        alt={`Badge for ${courseTitle ?? "course credential"}`}
        width={240}
        height={240}
        loading="lazy"
        className="mx-auto h-auto w-full max-w-[240px]"
      />

      <div className="space-y-1">
        <AndamioText variant="small" className="text-xs text-muted-foreground">
          Credential
        </AndamioText>
        <code className="block break-all font-mono text-[10px] leading-relaxed text-muted-foreground">
          {sltHash}
        </code>
      </div>

      <div className="flex flex-wrap gap-2">
        <AndamioButton size="sm" variant="outline" asChild>
          <a href={urls.share} target="_blank" rel="noopener noreferrer">
            Open
            <ExternalLinkIcon className="ml-1.5 h-3.5 w-3.5" />
          </a>
        </AndamioButton>
        <AndamioButton size="sm" variant="ghost" onClick={handleCopyEmbed}>
          Copy embed
        </AndamioButton>
      </div>
    </div>
  );
}
