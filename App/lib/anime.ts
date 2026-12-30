export type Anime = {
  id: number;
  title: { romaji: string };
  coverImage: { large: string };
};

const query = `{
  Page(perPage: 12) {
    media(type: ANIME, isAdult: false, sort: TRENDING_DESC) {
      id
      title { romaji }
      coverImage { large }
    }
  }
}`;

export async function getTrending(): Promise<Anime[]> {
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 }, // cache 1 jam
  });
  if (!res.ok) throw new Error("Gagal mengambil data");
  const json = await res.json();
  return json.data.Page.media;
}