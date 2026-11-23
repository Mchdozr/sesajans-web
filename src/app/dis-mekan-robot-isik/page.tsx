import type { Metadata } from "next";
import { KeywordHubContent } from "@/components/KeywordHubContent";
import { getKeywordHub } from "@/lib/keyword-hubs";
import { buildMetadata } from "@/lib/seo";

const hub = getKeywordHub("dis-mekan-robot-isik")!;

export const metadata: Metadata = buildMetadata({
  title: hub.seoTitle,
  description: hub.seoDescription,
  path: hub.path,
  image: hub.heroImage,
  keywords: hub.keywords,
});

export default function DisMekanRobotIsikPage() {
  return <KeywordHubContent data={hub} />;
}
