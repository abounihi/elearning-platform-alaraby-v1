export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-zinc-50 font-sans p-8">
      <main className="flex flex-col items-center gap-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-black sm:text-6xl">
          Bienvenue sur notre école de langue
        </h1>

        <p className="max-w-xl text-lg text-zinc-600">
          Apprenez l'arabe et le Coran facilement avec Al Arabi academy
          Des sessions adaptées pour enfants et adultes.
        </p>

        <div className="flex gap-4">
          <a
            href="/register"
            className="rounded-full bg-black px-8 py-3 text-white transition hover:bg-zinc-800"
          >
            S'inscrire maintenant
          </a>
        </div>
      </main>
    </div>
  );
}