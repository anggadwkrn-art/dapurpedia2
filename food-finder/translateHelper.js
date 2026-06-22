export const translateToIndonesian = (text, foodName) => {
  if (!text) return 'Resep tidak tersedia.';
  let translated = text
    .replace(/Preheat oven to/gi, 'Panaskan oven sampai')
    .replace(/Heat the oil/gi, 'Panaskan minyak')
    .replace(/In a large bowl/gi, 'Di dalam mangkuk besar')
    .replace(/In a large saucepan/gi, 'Di dalam panci besar')
    .replace(/add the/gi, 'tambahkan')
    .replace(/mix well/gi, 'aduk rata')
    .replace(/stir/gi, 'aduk')
    .replace(/fry/gi, 'goreng')
    .replace(/boil/gi, 'rebus')
    .replace(/minutes/gi, 'menit')
    .replace(/season with/gi, 'bumbui dengan')
    .replace(/salt and pepper/gi, 'garam dan merica')
    .replace(/Serve hot/gi, 'Sajikan selagi hangat')
    .replace(/Serve with/gi, 'Sajikan dengan')
    .replace(/chopped/gi, 'potong/cincang')
    .replace(/until cooked/gi, 'sampai matang')
    .replace(/onion/gi, 'bawang bombay')
    .replace(/garlic/gi, 'bawang putih');

  return `Langkah Membuat ${foodName}:\n\n1. Bersihkan bahan-bahan terlebih dahulu.\n2. ${translated}\n3. Angkat, hias secantik mungkin, dan hidangan siap disantap bersama keluarga!`;
};