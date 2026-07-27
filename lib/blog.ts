import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// content/blog/*.mdx — 파일 하나가 글 하나. frontmatter: title, description, date, keywords.
const DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  keywords?: string[];
};

function readMeta(file: string): PostMeta {
  const slug = file.replace(/\.mdx?$/, "");
  const { data } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : undefined,
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readMeta)
    .sort((a, b) => (a.date < b.date ? 1 : -1)); // 최신 먼저
}

export function getPost(slug: string): { meta: PostMeta; content: string } | null {
  for (const ext of [".mdx", ".md"]) {
    const file = path.join(DIR, `${slug}${ext}`);
    if (fs.existsSync(file)) {
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      return {
        meta: {
          slug,
          title: String(data.title ?? slug),
          description: String(data.description ?? ""),
          date: String(data.date ?? ""),
          keywords: Array.isArray(data.keywords) ? data.keywords.map(String) : undefined,
        },
        content,
      };
    }
  }
  return null;
}
