import { useState } from "react";
import { NewsletterTopicCard } from "../../components/account/NewsletterTopicCard";
import { Button } from "../../components/ui/Button";
import { newsletterContent, newsletterTopics } from "../../utils/accountData";

export function NewslettersPage() {
  const [selectedTopics, setSelectedTopics] = useState({});

  function toggleTopic(topicId) {
    setSelectedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-700">Newsletters</h1>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_240px]">
        <div className="card-surface overflow-hidden">
          <img
            src={newsletterContent.bannerImage}
            alt="Newsletter banner"
            className="h-56 w-full object-cover"
          />
        </div>

        <aside className="card-surface flex flex-col justify-center p-5 sm:p-6">
          <p className="text-sm leading-7 text-ink-500">{newsletterContent.bannerText}</p>
          <Button className="mt-6 self-start">SUBSCRIBE</Button>
        </aside>
      </div>

      <section className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-500">Choose topics</p>
        <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {newsletterTopics.map((topic) => (
            <NewsletterTopicCard
              key={topic.id}
              topic={topic}
              selected={Boolean(selectedTopics[topic.id])}
              onToggle={toggleTopic}
            />
          ))}
        </div>
      </section>

      <section className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-500">Info</p>
        <div className="mt-3 grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
          <article className="card-surface p-5 sm:p-6">
            <p className="text-sm leading-7 text-ink-500">{newsletterContent.infoText}</p>
          </article>

          <div className="card-surface overflow-hidden">
            <img
              src={newsletterContent.infoImage}
              alt="Newsletter information"
              className="h-full min-h-[220px] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
