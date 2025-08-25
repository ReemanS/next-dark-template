import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background dark:bg-background-dark">
      <h1 className="text-3xl font-bold mb-4 text-text dark:text-text-dark">
        Welcome to your app!
      </h1>
      <p className="some-text pb-4">
        Move the ThemeToggle below to anywhere in your app and start building
        your app :D
      </p>
      <ThemeToggle />
    </main>
  );
}
