import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Target, Wallet, Bell, Zap, ChevronRight } from 'lucide-react'

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)

  const steps = [
    {
      icon: Target,
      title: 'Never miss a USDT drop',
      description: 'Get instant alerts for FCFS opportunities across 15+ platforms',
      color: 'from-primary to-accent'
    },
    {
      icon: Wallet,
      title: 'Connect your wallet',
      description: 'One-tap claiming with MiniKit integration',
      color: 'from-accent to-warning'
    },
    {
      icon: Bell,
      title: 'Enable notifications',
      description: 'Save this Frame to receive push alerts',
      color: 'from-primary to-success'
    },
    {
      icon: Zap,
      title: 'Start sniping drops',
      description: 'Beat the bots with reputation-scored opportunities',
      color: 'from-success to-primary'
    },
  ]

  const currentStep = steps[step]
  const Icon = currentStep.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-surface to-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center mb-8"
          >
            <motion.div 
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentStep.color} mx-auto mb-6 flex items-center justify-center shadow-glow`}
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <Icon className="w-10 h-10 text-bg" />
            </motion.div>
            <h1 className="text-3xl font-bold mb-3">{currentStep.title}</h1>
            <p className="text-textMuted">{currentStep.description}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <motion.div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                i <= step ? 'bg-primary' : 'bg-border'
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: i * 0.1 }}
            />
          ))}
        </div>

        <motion.button
          onClick={() => {
            if (step < steps.length - 1) {
              setStep(step + 1)
            } else {
              onComplete()
            }
          }}
          className="w-full py-4 bg-primary text-bg font-semibold rounded-lg hover:bg-primaryHover transition-all shadow-glow flex items-center justify-center gap-2 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{step < steps.length - 1 ? 'Continue' : 'Start Sniping'}</span>
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {step > 0 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setStep(step - 1)}
            className="w-full mt-3 py-3 text-textMuted hover:text-text transition-colors"
          >
            Back
          </motion.button>
        )}

        <div className="mt-6 text-center">
          <p className="text-xs text-textMuted">
            Step {step + 1} of {steps.length}
          </p>
        </div>
      </div>
    </div>
  )
}