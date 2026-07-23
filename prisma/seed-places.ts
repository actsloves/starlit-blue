import { PrismaClient } from "@prisma/client";
import { readdirSync } from "node:fs";

// public/images/places 의 이미지들을 Place로 등록(멱등). 타이틀/내용은 어드민에서 채운다.
const db = new PrismaClient();
const DIR = "/Users/jo/project/retire/public/images/places";

async function main() {
  const files = readdirSync(DIR)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort();
  let order = 1;
  for (const f of files) {
    const slug = f.replace(/\.[^.]+$/, "");
    await db.place.upsert({
      where: { slug },
      update: { image: `/images/places/${f}` },
      create: { slug, image: `/images/places/${f}`, order, active: true },
    });
    order++;
  }
  console.log(`seeded ${files.length} places`);
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
