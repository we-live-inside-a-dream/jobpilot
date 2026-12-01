import { faker } from "@faker-js/faker";
import { db } from "../src/lib/db";

async function main() {
  const email = process.env.SEED_USER_EMAIL;
  if (!email) throw new Error("Set SEED_USER_EMAIL in .env");
  await db.$transaction(
    async (tx) => {
      // 1. Clear tables (order matters!)
      await tx.application.deleteMany();
      await tx.resume.deleteMany();
      await tx.job.deleteMany();
      await tx.company.deleteMany();

      // 2. Create the demo user with resumes
      const user = await tx.user.findUnique({
        where: {
          email,
        },
      });
      if (!user) {
        throw new Error(
          `No user with email ${email}. Sign in with GitHub once first, then run the seed.`,
        );
      }

      // Create Resumes
      const resume = await tx.resume.create({
        data: {
          title: "Backend Engineer Resume",
          content: "...",
          userId: user.id,
        },
      });

      // 3. Create companies with jobs
      const jobIds: string[] = [];

      for (let i = 0; i < 5; i++) {
        const company = await tx.company.create({
          data: {
            name: faker.company.name(),
            website: faker.internet.url(),
            jobs: {
              create: Array.from(
                { length: faker.number.int({ min: 2, max: 3 }) },
                () => ({
                  title: faker.person.jobTitle(),
                  url: faker.internet.url() + "/jobs/" + faker.string.uuid(),
                  description: faker.lorem.paragraph(2),
                  location: faker.helpers.arrayElement([
                    "Remote",
                    "London UK",
                    null,
                  ]),
                }),
              ),
            },
          },
          include: { jobs: true },
        });
        jobIds.push(...company.jobs.map((job) => job.id));
      }

      // 4. Create applications in different statuses
      const statuses = [
        "DISCOVERED",
        "APPLIED",
        "INTERVIEWING",
        "OFFER",
        "REJECTED",
      ] as const;
      for (const [i, status] of statuses.entries()) {
        const isDiscovered = status === "DISCOVERED";
        await tx.application.create({
          data: {
            status,
            matchScore: isDiscovered
              ? null
              : faker.number.int({ min: 0, max: 100 }),
            notes: `Demo application ${i + 1}`,
            user: { connect: { id: user.id } },
            job: { connect: { id: jobIds[i] } },
            ...(isDiscovered
              ? null
              : { resume: { connect: { id: resume.id } } }),
            appliedAt: isDiscovered ? null : faker.date.recent(),
          },
        });
      }
    },
    { timeout: 30_000 },
  );

  console.log("🌱 seed complete");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
