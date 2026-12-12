import photoCredits from '../assets/service-photos/credits.json';

const photos = import.meta.glob('../assets/service-photos/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
});

export default function TopicPhoto({ topic, className = 'service-topic-image' }) {
  const credit = photoCredits[topic.slug];
  const src = photos[`../assets/service-photos/${topic.slug}.jpg`];

  if (!src) return null;

  return (
    <img
      className={className}
      src={src}
      alt={credit?.alt || topic.title}
      title={credit ? `Photo by ${credit.photographer} on Unsplash` : topic.title}
      loading="lazy"
      decoding="async"
    />
  );
}
