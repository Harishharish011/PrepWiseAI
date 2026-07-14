export default function GridOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundSize: '60px 60px',
        backgroundImage:
          'linear-gradient(to right, rgba(196,125,46,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(196,125,46,0.025) 1px, transparent 1px)',
        maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%)',
      }}
    />
  )
}
