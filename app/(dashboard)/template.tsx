// Re-mounts on every navigation, so each page enters with a short fade + rise.
// The final keyframe is `transform: none`, so fixed-position children are unaffected afterwards.
export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
