export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center">
      {children}
    </section>
  );
}
