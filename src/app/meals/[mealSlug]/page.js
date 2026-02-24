import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getMeal } from '@/src/lib/meals';
import styles from './page.module.css';

export async function getMealSlug({ params }) {
  const { mealSlug } = await params;
  const meal = getMeal(mealSlug);
  if (!meal) {
    notFound();
  }
  return await meal;
}

export async function generateMetadata({ params }) {
  const meal = await getMealSlug({ params });
  return { title: meal.title, description: meal.summary };
}

export default async function MealDetailsPage({ params }) {
  const meal = await getMealSlug({ params });
  const mealInstructions = meal.instructions.replace(/\n/g, '<br />');
  return (
    <>
      <header className={styles.header}>
        <div className={styles.image}>
          <Image src={meal.image} alt={meal.title} fill sizes='33vw' />
        </div>
        <div className={styles.headerText}>
          <h1>{meal.title}</h1>
          <p className={styles.creator}>
            by <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
          </p>
          <p className={styles.summary}>{meal.summary}</p>
        </div>
      </header>
      <main>
        <p
          className={styles.instructions}
          dangerouslySetInnerHTML={{
            __html: mealInstructions,
          }}
        ></p>
      </main>
    </>
  );
}
