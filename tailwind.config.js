export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 35px 120px -35px rgba(139,92,246,0.45)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top, rgba(168,85,247,0.18), transparent 40%)',
      },
    },
  },
  plugins: [],
}
