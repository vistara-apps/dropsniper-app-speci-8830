import { motion } from 'framer-motion'
import { X, CheckCircle, AlertTriangle } from 'lucide-react'

export default function NotificationToast({ notification }) {
  const isSuccess = notification.type === 'success'
  const Icon = isSuccess ? CheckCircle : AlertTriangle

  return (
    <motion.div
      initial={{ opacity: 0, y: -50, x: '-50%' }}
      animate={{ opacity: 1, y: 0, x: '-50%' }}
      exit={{ opacity: 0, y: -50, x: '-50%' }}
      className="fixed top-6 left-1/2 z-50 max-w-md w-full"
    >
      <div className={`bg-surface border-2 rounded-lg p-4 shadow-elevated flex items-start gap-3 ${
        isSuccess ? 'border-success' : 'border-warning'
      }`}>
        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
          isSuccess ? 'text-success' : 'text-warning'
        }`} />
        <p className="flex-1 text-sm">{notification.message}</p>
      </div>
    </motion.div>
  )
}