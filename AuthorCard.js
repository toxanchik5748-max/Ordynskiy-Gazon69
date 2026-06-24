import AuthorCard from "@/components/AuthorCard";

export default function AboutPage() {
  return (
    <AuthorCard
      name="Иван Иванов"
      description="Frontend разработчик, специализируюсь на Next.js, React и UI/UX. Люблю создавать быстрые и удобные веб-приложения."
      links={[
        { label: "GitHub", url: "https://github.com/username" },
        { label: "Telegram", url: "https://t.me/username" },
        { label: "LinkedIn", url: "https://linkedin.com/in/username" },
      ]}
    />
  );
}