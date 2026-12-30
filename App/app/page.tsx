import { getTrending } from "../lib/anime";

export default async function Home() {
  const list = await getTrending();

  return (
    <main className="grid grid-cols-2 gap-4 p-6 md:grid-cols-4">
      {list.map((anime) => (
        <div key={anime.id}>
          <img src={anime.coverImage.large} alt="" />
          <p>{anime.title.romaji}</p>
        </div>
      ))}
    </main>
  );
}