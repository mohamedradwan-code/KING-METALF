import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Item = {
  id: string
  title: string
  content: React.ReactNode
}

const DoorPanel: React.FC<{
  item: Item,
  isOpen: boolean,
  onToggle: () => void
}> = ({ item, isOpen, onToggle }) => {
  return (
    <div className="steel-panel rounded-2xl my-3 border border-white/10">
      <button
        className="w-full px-5 py-4 flex items-center justify-between text-left select-none focus:outline-none focus:ring-2 focus:ring-white/20"
        aria-expanded={isOpen}
        aria-controls={`panel-${item.id}`}
        onClick={onToggle}
      >
        <span className="text-lg md:text-xl font-semibold tracking-wide">{item.title}</span>
        <span className="text-sm opacity-70">{isOpen ? 'إغلاق' : 'فتح'}</span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`panel-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 border-t border-white/10 bg-steel-750/60 backdrop-blur-sm">
              {item.content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const DoorAccordion: React.FC<{ items: Item[] }> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <section className="max-w-5xl mx-auto">
      {items.map((it) => (
        <DoorPanel
          key={it.id}
          item={it}
          isOpen={openId === it.id}
          onToggle={() => setOpenId(openId === it.id ? null : it.id)}
        />
      ))}
    </section>
  )
}

export default DoorAccordion
