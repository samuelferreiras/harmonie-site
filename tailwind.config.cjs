module.exports = {
  content: ['./dist/**/*.html', './src/scripts/*.js'],
  theme: {
    extend: {
      colors: {
        offwhite: '#F5F0E8', bege: '#E8DCCB', champagne: '#C7B299',
        dourado: '#B59A62', douradoDark: '#8A7344', douradoTexto: '#725D33', // Texto = contraste AA em fundo claro
        grafite: '#2E2A25', tinta: '#1F1C19',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      minHeight: { 11: '2.75rem' }, minWidth: { 6: '1.5rem' },
      screens: { xs: '420px' },
    },
  },
};
