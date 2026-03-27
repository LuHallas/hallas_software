import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import styles from "./page.module.css";

export const metadata = {
  title: "HALLAS.SOFTWARE — Para Agências",
  description: "Braço técnico white-label para agências de marketing. SAP, ERP, Salesforce e desenvolvimento web sem aparecer para o cliente final.",
};

export default function Agencias() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOrb} />
        <div className={styles.heroGrid}>
          <div>
            <Eyebrow>Para agências de marketing</Eyebrow>
            <h1 className={styles.h1}>
              <div style={{ color: "var(--text)" }}>Seu cliente</div>
              <div style={{ color: "var(--text3)" }}>pediu. A</div>
              <div style={{ color: "var(--cyan)" }}>HALLAS.SW</div>
              <div style={{ color: "var(--cyan)" }}>resolve.</div>
            </h1>
            <p className={styles.heroSub}>
              A HALLAS.SW é o braço técnico que sua agência não tem internamente — e não precisa ter.{" "}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>Você mantém o cliente, a gente faz a entrega.</strong>{" "}
              White-label completo, sem conflito de interesse.
            </p>
            <div className={styles.heroBtns}>
              <Button href="/contato">Quero ser parceiro →</Button>
              <Button href="#como" variant="outline">Como funciona ↓</Button>
            </div>
          </div>

          <div className={styles.fluxoCard}>
            <div className={styles.fluxoCardTop} />
            <div className={styles.fluxoLabel}>Modelo white-label</div>
            {[
              { icon: "🏢", label: "Agência recebe o briefing", tag: "ORIGEM", tagColor: "var(--cyan)", arrow: "↓ repassa para a HALLAS.SW" },
              { icon: "⚡", label: "HALLAS.SW executa o projeto", tag: "EXECUÇÃO", tagColor: "var(--blue3)", arrow: "↓ entrega para a agência" },
              { icon: "✓", label: "Agência entrega ao cliente", tag: "ENTREGUE", tagColor: "var(--cyan)", arrow: null },
            ].map((item, i) => (
              <div key={i}>
                <div className={styles.fluxoRow} style={{ background: "var(--surf2)", border: "0.5px solid var(--b1)" }}>
                  <span style={{ fontSize: "12px" }}>{item.icon}</span>
                  <span className={styles.fluxoRowText}>{item.label}</span>
                  <span className={styles.fluxoTag} style={{ color: item.tagColor }}>{item.tag}</span>
                </div>
                {item.arrow && <div className={styles.fluxoArrow}>{item.arrow}</div>}
              </div>
            ))}
            <div className={styles.fluxoFooter}>
              {[
                { color: "var(--blue3)", text: "Sua marca no projeto. O cliente não sabe." },
                { color: "var(--cyan)", text: "Sem conflito. Nunca vamos contatar seu cliente." },
                { color: "var(--blue3)", text: "Um canal só. Você fala com quem está fazendo." },
              ].map((p) => (
                <div key={p.text} className={styles.fluxoFooterItem}>
                  <div className={styles.dot} style={{ background: p.color }} />
                  <span style={{ fontSize: "12px", color: "var(--text2)", lineHeight: 1.6 }}>{p.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* COMO FUNCIONA */}
      <section id="como" className={styles.section}>
        <div className={styles.container}>
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Quatro etapas. </span>
            <span style={{ color: "var(--cyan)" }}>Zero atrito.</span>
          </h2>
          <p className={styles.sectionLead}>
            Do briefing à entrega, a agência mantém o controle total da relação com o cliente. A HALLAS.SW fica nos bastidores.
          </p>

          <div className={styles.stepsGrid}>
            {[
              { num: "01 · BRIEFING", title: "Agência passa o contexto", body: "O que o cliente precisa, qual sistema está envolvido e qual é o prazo real. Sem formulário de 40 campos." },
              { num: "02 · DIAGNÓSTICO", title: "HALLAS.SW mapeia e propõe", body: "Diagnóstico técnico honesto em até 24h. Se for maior do que parece, falamos antes de começar." },
              { num: "03 · EXECUÇÃO", title: "Desenvolvimento com updates", body: "A agência acompanha o progresso. Updates no ritmo combinado — sem sumir no meio do projeto." },
              { num: "04 · ENTREGA", title: "Agência apresenta ao cliente", body: "Entrega com a marca da agência. Suporte pós-entrega disponível para qualquer necessidade futura." },
            ].map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <div className={styles.stepNum}>{step.num}</div>
                <div className={styles.stepTitle}>{step.title}</div>
                <p className={styles.stepBody}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* GARANTIAS */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow>Nossas garantias</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>O que garantimos </span>
            <span style={{ color: "var(--cyan)" }}>para sua agência.</span>
          </h2>
          <p className={styles.sectionLead}>
            O modelo white-label só funciona com regras claras. Essas são as garantias que a HALLAS.SW oferece para toda agência parceira.
          </p>

          <div className={styles.grid3}>
            {[
              { icon: "🎯", title: "Sua marca. Sempre.", body: "O cliente final recebe o projeto com a identidade da agência. A HALLAS.SW não aparece em nenhuma comunicação." },
              { icon: "🔒", title: "Seu cliente. Protegido.", body: "Nunca vamos contatar, prospectar ou atender diretamente clientes de agências parceiras. Sem exceções." },
              { icon: "📞", title: "Um canal de comunicação.", body: "Você fala com quem está construindo. Nenhum intermediário. Respostas no mesmo dia." },
              { icon: "📅", title: "Prazo combinado é real.", body: "Se algo mudar no escopo ou prazo, a agência sabe antes — não no dia da entrega." },
              { icon: "💰", title: "Sua margem. Sua decisão.", body: "A HALLAS.SW cobra da agência. O que a agência cobra do cliente é decisão exclusivamente dela." },
              { icon: "🔧", title: "Suporte pós-entrega.", body: "O projeto entregue não é o fim. A agência pode contar com suporte técnico contínuo." },
            ].map((g) => (
              <div key={g.title} className={styles.garantiaCard}>
                <div className={styles.garantiaIcon}>{g.icon}</div>
                <div className={styles.garantiaTitle}>{g.title}</div>
                <p className={styles.garantiaBody}>{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* PARCERIA */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Eyebrow color="var(--gold)">Parceria e ecossistema</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Cresce quem indica </span>
            <span style={{ color: "var(--gold)" }}>e é indicado.</span>
          </h2>

          <div className={styles.parceiraGrid}>
            <div className={styles.parceiraLeft}>
              <div className={styles.parceiraTitle}>Tech que a agência não precisava ter internamente.</div>
              <p className={styles.parceiraBody}>
                SAP, ERP, Salesforce, desenvolvimento fullstack — projetos que antes a agência precisava recusar por falta de capacidade técnica. Com a HALLAS.SW como parceira, nenhum projeto precisa ser recusado.
              </p>
              {[
                "Nunca mais recusar um projeto por falta de tech interna.",
                "Ampliar o portfólio sem contratar nenhum desenvolvedor.",
                "Manutenção contínua dos clientes sem overhead interno.",
                "Indicações da HALLAS.SW quando nossos clientes precisam de marketing.",
              ].map((item) => (
                <div key={item} className={styles.parceiraItem}>
                  <div className={styles.dot} style={{ background: "var(--gold)", marginTop: "5px" }} />
                  <span className={styles.parceiraItemText}>{item}</span>
                </div>
              ))}
            </div>

            <div className={styles.parceiraRight}>
              <Eyebrow color="var(--gold)">Indicação mútua</Eyebrow>
              <div className={styles.parceiraTitle}>Quando nossos clientes precisam de marketing, sua agência é a primeira indicação.</div>
              <p className={styles.parceiraBody}>
                A HALLAS.SW atende empresas diretamente. Quando elas precisam de estratégia ou marketing digital — fazemos a indicação ativamente.
              </p>
              <div className={styles.tags}>
                {[
                  { label: "Indicação bidirecional", color: "var(--gold)", bg: "rgba(212,170,86,0.08)", border: "rgba(212,170,86,0.2)" },
                  { label: "Sem conflito", color: "var(--text3)", bg: "rgba(255,255,255,0.04)", border: "var(--b2)" },
                ].map((tag) => (
                  <span key={tag.label} className={styles.tagItem} style={{ color: tag.color, background: tag.bg, border: `0.5px solid ${tag.border}` }}>
                    {tag.label}
                  </span>
                ))}
              </div>
              <Button href="/contato">Quero ser parceira →</Button>
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* FAQ */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow>Perguntas frequentes</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>O que as agências </span>
            <span style={{ color: "var(--cyan)" }}>perguntam antes de fechar.</span>
          </h2>

          <div className={styles.faqGrid}>
            {[
              { q: "O cliente vai saber que a HALLAS.SW existe?", a: "Não, a menos que você queira apresentar. Todo o projeto é entregue com a identidade da agência. Nenhuma menção à HALLAS.SW em código, documentação ou comunicação com o cliente final." },
              { q: "Como funciona a precificação?", a: "A HALLAS.SW cobra da agência. O que a agência cobra do cliente é decisão exclusivamente dela. Não temos visibilidade nem interferência na precificação." },
              { q: "A HALLAS.SW pode tentar pegar meu cliente diretamente?", a: "Não. Nunca contatamos, prospectamos ou atendemos diretamente clientes de agências parceiras. O relacionamento pertence à agência." },
              { q: "Quais tipos de projeto a HALLAS.SW aceita?", a: "Sites, landing pages, e-commerce, integrações SAP/ERP, Salesforce e manutenção de sistemas. Se estiver fora do escopo, falamos antes." },
              { q: "Como funciona a comunicação durante o projeto?", a: "A agência tem um contato direto com quem está desenvolvendo. Nenhum intermediário. Updates no ritmo combinado." },
              { q: "E se o projeto precisar de suporte depois da entrega?", a: "A HALLAS.SW oferece suporte contínuo pós-entrega. A agência pode contar com o mesmo time que desenvolveu." },
            ].map((item) => (
              <div key={item.q} className={styles.faqItem}>
                <div className={styles.faqQ}>{item.q}</div>
                <p className={styles.faqA}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* CTA */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <div>
              <Eyebrow>Pronto para começar?</Eyebrow>
              <div className={styles.ctaTitle}>Sua agência nunca mais precisa recusar um projeto.</div>
              <p className={styles.ctaSub}>Entre em contato e a gente explica como o modelo funciona para o perfil da sua agência.</p>
            </div>
            <div className={styles.ctaRight}>
              <Button href="/contato">Quero ser parceira →</Button>
              <span className={styles.ctaHint}>Retorno em até 1 dia útil</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}