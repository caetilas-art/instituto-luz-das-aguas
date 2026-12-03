import atividades from "../../public/images/atividades.jpg";
import convite from "../../public/images/convite.jpg";
import foto01 from "../../public/images/foto-01.jpg";
import foto02 from "../../public/images/foto-02.jpg";
import fotoBruna from "../../public/images/foto-bruna.jpg";
import fotoProvaLancamento from "../../public/images/foto-prova-lancamento.jpg";
import logo from "../../public/images/logo-instituto-luz-das-aguas.jpg";
import institutoCapa from "../../public/images/instituto-luz-das-aguas.jpg";
import institutoJuntos from "../../public/images/instituto-luz-das-aguas-00.jpg";
import pilares from "../../public/images/pilares.jpg";
import proposito from "../../public/images/proposito.jpg";

export const images = {
  logo,
  fotoBruna,
  fotoProvaLancamento,
  foto01,
  foto02,
};

export type GalleryItem = {
  src: typeof atividades;
  alt: string;
  title: string;
  caption: string;
};

export const institutionalGallery: GalleryItem[] = [
  {
    src: institutoCapa,
    title: "Lançamento do Instituto",
    caption: "Cultivando essências, transformando vidas: lançamento em 5 de setembro, na Av. Dr. Sylvio de Campos, 631, em Perus.",
    alt: "Cartaz oficial de lançamento do Instituto Luz das Águas em tons de dourado e creme, com sol nascente, ramos de folhas, velas e taças com frutas, anunciando o evento de 5 de setembro às 16h em Perus, São Paulo.",
  },
  {
    src: proposito,
    title: "Nosso Propósito",
    caption: "Promover a cultura a partir do espaço de terreiro, valorizando saberes ancestrais e o bem-estar integral.",
    alt: "Arte institucional “Nosso Propósito” do Instituto Luz das Águas: texto sobre promover a cultura a partir do terreiro e valorizar os saberes ancestrais, ao lado de uma árvore e de uma mesa farta de frutas e flores amarelas.",
  },
  {
    src: pilares,
    title: "Nossas Frentes",
    caption: "Bem-estar e autocuidado, arte e poesia e acolhimento psicológico.",
    alt: "Arte “Nossas Frentes” com os três pilares do Instituto Luz das Águas — Bem-Estar e Autocuidado, Arte e Poesia, e Acolhimento Psicológico —, representados por ícones de flor de lótus, pena e coração.",
  },
  {
    src: atividades,
    title: "Agenda de Atrações",
    caption: "Coffee break, limpeza de pele, massagem relaxante, música e performance artística no lançamento oficial.",
    alt: "Cartaz da agenda de atrações do lançamento oficial do Instituto Luz das Águas: coffee break, limpeza de pele, massagem relaxante e apresentações musicais, sobre fundo de árvore e mesa decorada com flores amarelas.",
  },
  {
    src: convite,
    title: "Participe, Contribua, Transforme",
    caption: "Três caminhos para fazer parte: participar, oferecer e apoiar.",
    alt: "Convite do Instituto Luz das Águas com três colunas — Quero Participar, Quero Oferecer e Quero Apoiar —, listando voluntariado, oficinas, atendimento profissional, doações e parcerias, com o contato de WhatsApp.",
  },
  {
    src: institutoJuntos,
    title: "Juntos Somos Mais Fortes",
    caption: "Axé que acolhe, cultura que liberta, cuidado que transforma.",
    alt: "Arte “Juntos Somos Mais Fortes” do Instituto Luz das Águas, que convida a doar tempo, talento ou apoio, com a frase “Axé que acolhe, cultura que liberta, cuidado que transforma” e vasos dourados com velas.",
  },
];
