

interface HeroBannerProps {
  compact?: boolean;
}

export default function HeroBanner({ compact }: HeroBannerProps) {
  return (
    <div className={`relative w-full flex flex-col items-center justify-center ${compact ? 'py-2 mb-2' : 'py-12 mb-8'} bg-gradient-to-r from-emerald-700/80 via-gray-900/80 to-emerald-500/60 rounded-2xl shadow-lg overflow-hidden animate-fade-in`}>
      <h1 className={`font-extrabold text-white drop-shadow-lg tracking-tight ${compact ? 'text-2xl md:text-3xl mb-0.5' : 'text-4xl md:text-5xl mb-2'}`}>
        Welcome to <span className="text-emerald-300">StoreMaster</span>
      </h1>
      <p className={`text-gray-200 max-w-2xl text-center ${compact ? 'text-sm md:text-base mb-1' : 'text-lg md:text-xl mb-4'}`}>
        Discover, rate, and manage the best stores around you. Your one-stop platform for store ratings and reviews.
      </p>
      <div className={`flex gap-2 ${compact ? 'mt-0' : 'mt-2'}`}>
        <span className="inline-block px-3 py-1.5 rounded-full bg-emerald-500/90 text-gray-900 font-semibold shadow hover:scale-105 transition-transform">Fast</span>
        <span className="inline-block px-3 py-1.5 rounded-full bg-emerald-400/80 text-gray-900 font-semibold shadow hover:scale-105 transition-transform">Secure</span>
        <span className="inline-block px-3 py-1.5 rounded-full bg-emerald-300/80 text-gray-900 font-semibold shadow hover:scale-105 transition-transform">User Friendly</span>
      </div>
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl animate-pulse" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-700/20 rounded-full blur-2xl animate-pulse" />
    </div>
  );
}
