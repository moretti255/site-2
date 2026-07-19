export const products = {
  devotional30: {
    title: "Devocional Caminho Cristão - 30 Dias",
    priceOld: "R$ 49,90",
    price: "R$ 19,90",
    checkout: "https://pay.kiwify.com.br/n0KeRIz"
  },

  devotional365: {
    title: "Devocional Caminho Cristão - 365 Dias",
    priceOld: "R$ 79,90",
    price: "R$ 24,90",
    checkout: "https://pay.kiwify.com.br/Speqoid"
  }
}

export type ProductKey = keyof typeof products;
