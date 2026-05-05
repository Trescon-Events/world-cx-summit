export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        .wcx-nav,
        .wcx-mobile-menu,
        footer {
          display: none !important;
        }
      `}</style>
      {children}
    </>
  );
}
