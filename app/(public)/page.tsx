import Link from "next/link"

export default function HomePage() {
  return (
    <div className="space-y-6 p-8">
      <h1 className="text-3xl font-bold">
        AI-Native SEO & Brand Intelligence
      </h1>

      <p className="text-gray-400 max-w-xl">
        Kasparro helps brands understand and improve how they appear in
        AI-powered search systems like ChatGPT, Gemini, and Perplexity.
      </p>

      <Link href="/app/dashboard">
        <button className="border px-4 py-2 rounded">
          Run AI-SEO Audit
        </button>
      </Link>
    </div>
  )
}
