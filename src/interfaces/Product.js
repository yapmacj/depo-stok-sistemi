// Ürün veri modeli ve yardımcı fonksiyonlar
export const createProduct = (ad, miktar) => {
  return {
    id: Date.now(),
    ad,
    miktar,
  };
};