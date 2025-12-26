interface SnapshotCardProps {
  label: string
  value: string | number
}

export default function SnapshotCard({
  label,
  value,
}: SnapshotCardProps) {
  return (
    <div className="rounded-lg border border-gray-800 p-4 bg-gradient-to-b from-gray-900 to-black">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-2xl font-semibold mt-2">{value}</p>
    </div>
  )
}
