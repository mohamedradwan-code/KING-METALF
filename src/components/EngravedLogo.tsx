import React from 'react'

const EngravedLogo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 800 200"
      role="img"
      aria-label="KING METAL - ملوك الالوميتال فى مصر"
    >
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0e0e0f" />
          <stop offset="1" stopColor="#1f2225" />
        </linearGradient>
        <filter id="engrave" x="-20%" y="-20%" width="140%" height="140%">
          <feOffset dx="0" dy="1" in="SourceAlpha" result="off" />
          <feGaussianBlur in="off" stdDeviation="1" result="blur" />
          <feComposite in="blur" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="innerShadow" />
          <feColorMatrix in="innerShadow" type="matrix"
            values="0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0.9 0" result="shade" />
          <feMerge>
            <feMergeNode in="shade" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="800" height="200" rx="18" fill="url(#grad)" stroke="rgba(255,255,255,0.06)" />

      <g filter="url(#engrave)">
        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central"
          fontFamily="Inter, system-ui, sans-serif" fontWeight="800" fontSize="84"
          fill="#111" stroke="#9aa0a6" strokeWidth="1.2" style={{letterSpacing: '4px'}}>
          KING METAL
        </text>
        <text x="50%" y="78%" textAnchor="middle" dominantBaseline="central"
          fontFamily="Inter, system-ui, sans-serif" fontWeight="600" fontSize="24"
          fill="#9aa0a6">
          ملوك الالوميتال فى مصر
        </text>
      </g>
    </svg>
  )
}

export default EngravedLogo
