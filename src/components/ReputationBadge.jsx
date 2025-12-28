import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react'

export default function ReputationBadge({ score }) {
  let variant = 'low'
  let Icon = XCircle
  let bgColor = 'bg-danger'
  let textColor = 'text-danger'

  if (score >= 70) {
    variant = 'high'
    Icon = CheckCircle
    bgColor = 'bg-success'
    textColor = 'text-success'
  } else if (score >= 40) {
    variant = 'medium'
    Icon = AlertTriangle
    bgColor = 'bg-warning'
    textColor = 'text-warning'
  }

  return (
    <div className={`flex items-center gap-2 px-3 py-1 ${bgColor}/10 rounded-full`}>
      <Icon className={`w-4 h-4 ${textColor}`} />
      <span className={`text-sm font-semibold ${textColor}`}>{score}/100</span>
    </div>
  )
}