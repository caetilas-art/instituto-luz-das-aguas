export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://instituto-luz-das-aguas.vercel.app"
).replace(/\/$/, "");

export const SITE = {
  name: "Instituto Luz das Águas",
  shortDescription:
    "Espaço de acolhimento, memória e transformação social nascido do Templo Luz das Águas, em Perus (SP), guiado pelos saberes de matriz africana e afro-indígena e liderado pela Mestra Bruna.",
  address: {
    street: "Av. Dr. Sylvio de Campos, 631",
    district: "Perus",
    city: "São Paulo",
    state: "SP",
    country: "BR",
  },
  instagram: "luzquevemdasaguas",
  instagramUrl: "https://www.instagram.com/luzquevemdasaguas/",
  whatsappNumber: "5511996995357",
  whatsappDisplay: "(11) 99699-5357",
  pix: "54.021.402/0001-00",
  cnpj: "54.021.402/0001-00",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
