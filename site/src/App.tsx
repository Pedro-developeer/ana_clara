import { useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, MessageCircle, Plus } from 'lucide-react'
import './App.css'

const steps = [
  ['Primeira conversa', 'O que costuma estar no seu prato? Como são seus horários? A consulta começa pela sua história, antes de qualquer orientação.'],
  ['Um plano possível', 'Você e Ana Clara escolhem por onde começar, levando em conta seus objetivos, suas preferências e o tempo que tem para cozinhar.'],
  ['Ajustes na prática', 'Nos retornos, vocês conversam sobre o que funcionou, o que ficou difícil e o que vale experimentar de outro jeito.'],
]
const questions = [
  ['Ana Clara atende pessoas após cirurgia bariátrica?', 'Sim. Ana Clara atende pessoas no pós-operatório da cirurgia bariátrica. O acompanhamento considera sua rotina e as orientações da equipe de saúde responsável.'],
  ['O acompanhamento nutricional substitui a equipe médica?', 'Não. O cuidado nutricional complementa o acompanhamento da equipe de saúde e não substitui as orientações do cirurgião ou de outros profissionais responsáveis.'],
  ['Preciso levar exames?', 'Se tiver exames recentes, pode levá-los. A necessidade de outros documentos é orientada antes do encontro.'],
  ['Vou receber um cardápio pronto?', 'As orientações são individuais e devem considerar sua rotina e as recomendações da equipe que acompanha seu pós-operatório.'],
  ['O atendimento é presencial ou on-line?', 'Confirme com Ana Clara a modalidade e a disponibilidade antes de marcar.'],
  ['Como posso falar sobre o agendamento?', 'O site não agenda consultas automaticamente. Use a seção de contato abaixo para chamar Ana Clara no WhatsApp e confirmar a disponibilidade.'],
]
const credit = 'https://commons.wikimedia.org/wiki/File:Illustration_Ficus_carica0.jpg'
const whatsapp = 'https://wa.me/556282305834?text=Ol%C3%A1%2C%20Ana%20Clara!%20Gostaria%20de%20saber%20mais%20sobre%20o%20acompanhamento%20nutricional%20no%20p%C3%B3s-operat%C3%B3rio%20bari%C3%A1trico.'

function Specimen() {
  const [detail, setDetail] = useState(false)
  return <figure className="specimen">
    <div className="plate-head micro"><span>Nutrição &amp; cuidado</span><span>Uma visão integral</span></div>
    <div className={'specimen-stage' + (detail ? ' detail' : '')} role="img" aria-label={detail ? 'Interior do figo, símbolo do cuidado que começa por dentro' : 'Figo inteiro e em corte, símbolo do cuidado que começa por dentro'}>
      <div className="orbit" /><img className="whole" src="/brand/fig-whole.webp" alt="" /><img className="cut" src="/brand/fig-cut.webp" alt="" />
    </div>
    <figcaption><div><span className="micro">A essência da marca</span><span className="species">Cuidado que floresce por dentro</span></div><button type="button" aria-pressed={detail} onClick={() => setDetail(!detail)}>Explorar conceito <Plus size={16} aria-hidden="true" /></button></figcaption>
  </figure>
}

function App() {
  return <div id="inicio">
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <header className="wrap mast">
      <a className="identity" href="#inicio" aria-label="Ana Clara Ferreira, início"><img src="/brand/ac-olive.webp" alt="" /><span>Ana Clara Ferreira<small>Nutricionista</small></span></a>
      <nav aria-label="Navegação principal"><a href="#sobre">Sobre</a><a href="#abordagem">Atendimento</a><a href="#duvidas">Dúvidas</a></nav>
    </header>
    <main id="conteudo">
      <section className="wrap cover" aria-labelledby="headline"><div className="cover-copy">
        <p className="kicker">Nutricionista · Pós-operatório bariátrico</p>
        <h1 id="headline"><span>Nutrição no</span> <span>pós-operatório</span> <span>bariátrico.</span></h1>
        <p className="lead">Ana Clara Ferreira atende pessoas após cirurgia bariátrica. Um acompanhamento nutricional atento à sua rotina e alinhado às orientações da equipe de saúde que acompanha você.</p>
        <a className="action" href="#abordagem">Conheça o atendimento <ArrowDown size={17} aria-hidden="true" /></a>
      </div><Specimen /></section>
      <section id="essencia" className="origin"><div className="wrap spread"><div><p className="kicker">01 / A origem</p><h2>Onde o figo<br />floresce.</h2></div><div className="prose"><p>As flores da figueira nascem por dentro. É desse detalhe, quase invisível à primeira vista, que vem o símbolo de Ana Clara.</p><p>Na consulta, o olhar também vai além do que se vê no prato. Há uma história, uma rotina e uma pessoa para escutar.</p></div></div></section>
      <section id="sobre" className="wrap spread personal"><figure className="bookplate"><img src="/brand/figuier-1885.webp" alt="Prancha histórica da figueira com folhas, ramo, fruto e corte interno" loading="lazy" /><figcaption><a href={credit}>O. W. Thomé, 1885 · Ver original ↗</a></figcaption></figure><div><p className="kicker">02 / A nutricionista</p><h2>Ana Clara<br />Ferreira</h2><div className="prose"><p>Para Ana Clara, entender como você come passa por conhecer a sua mesa: quem cozinha, do que você gosta e como organiza as refeições nos dias mais corridos.</p><p>É dessa conversa que surgem as prioridades do acompanhamento, com orientações que fazem sentido também fora do consultório.</p></div></div></section>
      <section id="abordagem" className="care"><div className="wrap spread"><div><p className="kicker">03 / Nutrição bariátrica</p><h2>Da conversa<br />à sua mesa.</h2><p className="care-intro">O acompanhamento nutricional no pós-operatório começa pela sua história e respeita as recomendações da equipe responsável.</p></div><ol>{steps.map(([title, copy], i) => <li key={title}><span className="micro">0{i + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div></section>
      <section id="duvidas" className="wrap spread questions"><div><p className="kicker">04 / Antes da consulta</p><h2>Dúvidas<br />frequentes.</h2></div><div>{questions.map(([q, a]) => <details key={q}><summary>{q}<Plus size={19} aria-hidden="true" /></summary><p>{a}</p></details>)}</div></section>
      <section className="contact-cta" aria-labelledby="contact-title"><div className="wrap contact-inner"><div className="contact-copy"><p className="kicker">05 / Atendimento</p><h2 id="contact-title">Vamos conversar?</h2><p>Tire suas dúvidas e confirme a disponibilidade do acompanhamento diretamente com Ana Clara.</p></div><a className="contact-button" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true" /> Chamar no WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a></div></section>
    </main>
    <footer id="contato"><div className="wrap foot"><img src="/brand/ac-ivory.webp" loading="lazy" alt="Monograma de Ana Clara Ferreira" /><div><p>Ana Clara Ferreira</p><small>Nutricionista · Agendamento feito diretamente com Ana Clara.</small></div><a href="https://www.instagram.com/aclarafrodrigues/" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={16} aria-hidden="true" /></a><a href="#inicio">Voltar ao início <ArrowUp size={16} aria-hidden="true" /></a><a href={credit}>Crédito da gravura <ArrowUpRight size={16} aria-hidden="true" /></a></div></footer>
  </div>
}
export default App