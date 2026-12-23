/** Only needed to rebuild tailwind.css. See README.txt. */
module.exports = {
  content: ['./index.html', './script.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#F5C400',
          yellowDark: '#D9AD00',
          navy: '#0F172A',
          slate: '#1E293B',
          cream: '#FFFDF5'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Noto Sans Devanagari', 'sans-serif']
      }
    }
  }
};
