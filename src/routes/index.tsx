import { createFileRoute } from "@tanstack/react-router";
import { Workspace } from "@/components/market/workspace";
import { marketQuery, providerQuery, workspaceSearch } from "@/lib/workspace-data";

export const Route = createFileRoute("/")({
  validateSearch: workspaceSearch,
  loaderDeps: ({ search }) => ({ symbol: search.symbol, interval: search.interval, mode: search.mode }),
  loader: async ({ context, deps }) => {
    await Promise.all([context.queryClient.ensureQueryData(providerQuery), context.queryClient.ensureQueryData(marketQuery(deps.symbol, deps.interval, deps.mode))]);
  },
  head: () => ({ meta: [
    { title: "Phoenix / Pulse — Market Intelligence" },
    { name: "description", content: "A clearer view of the markets. Research charts, trend screeners and secure global data connections in one trading workspace." },
    { property: "og:title", content: "Phoenix / Pulse — Market Intelligence" },
    { property: "og:description", content: "A clearer view of the markets. Charts, trend research and global data connections." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <Workspace view="overview" />,
  errorComponent: () => <div className="market-error"><h1>Workspace could not load</h1><p>Refresh the page to try again.</p></div>,
  notFoundComponent: () => <div>Workspace not found.</div>,
});
