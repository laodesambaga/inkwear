export default function Placeholder({ title }: { title: string }) {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-6xl flex-col items-center justify-center px-4">
      <h1 className="font-display text-4xl font-bold">{title}</h1>
      <p className="mt-2 text-steel">Halaman ini dibangun di tahap berikutnya.</p>
    </section>
  )
}