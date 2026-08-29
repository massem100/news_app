// Valid JavaScript is valid TypeScript. This file is the JS you will live in.

const siteName = "News Central";

const formatCount = (n: number) => `${n} articles`;

const article = {
  title: "Local election results",
  description: "A closer race than expected",
  urlToImage: null as string | null,
};

const { title } = article;
const topics = ["entertainment", "sports", "gaming"] as const;
const withCars = [...topics, "cars"];

async function parseArticles(json: string) {
  const data = JSON.parse(json) as { articles: { title: string }[] };
  return data.articles.map((item) => item.title);
}

export { siteName, formatCount, title, withCars, parseArticles };
