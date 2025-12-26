export default function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">System Architecture</h1>

      <section>
        <h2 className="font-semibold text-lg mb-2">Input Assembler</h2>
        <p className="text-gray-400">
          Collects brand data such as website content, metadata, knowledge
          graph entities, and third-party signals used by AI search engines.
        </p>
      </section>

      <section>
        <h2 className="font-semibold text-lg mb-2">Context Pack</h2>
        <p className="text-gray-400">
          Normalizes and structures inputs into a unified context that can be
          consumed by AI audit modules.
        </p>
      </section>

      <section>
        <h2 className="font-semibold text-lg mb-2">Audit Modules</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-400">
          <li>AI Visibility</li>
          <li>Trust & EEAT</li>
          <li>Entity Coverage</li>
          <li>Source Authority</li>
          <li>Content Alignment</li>
          <li>Answer Presence</li>
          <li>Competitive Positioning</li>
        </ul>
      </section>

      <section>
        <h2 className="font-semibold text-lg mb-2">Output Surfaces</h2>
        <p className="text-gray-400">
          Outputs structured insights, scores, and recommendations into the
          Kasparro dashboard for decision-making.
        </p>
      </section>
    </div>
  )
}
