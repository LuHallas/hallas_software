import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import styles from "./page.module.css";

export const metadata = {
  title: "HALLAS.SOFTWARE — Para Empresas",
  description: "Tecnologia real para empresas que estão crescendo. SAP, ERP, Salesforce e desenvolvimento web customizado.",
};

export default function Empresas() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOrb1} />
        <div className={styles.heroOrb2} />
        <div className={styles.heroGrid}>
          <div>
            <Eyebrow color="var(--gold)">Para empresas</Eyebrow>
            <h1 className={styles.h1}>
              <div style={{ color: "var(--text)" }}>Pronto para</div>
              <div style={{ color: "var(--text3)" }}>o próximo</div>
              <div style={{ color: "var(--gold)" }}>nível?</div>
            </h1>
            <p className={styles.heroSub}>
              Empresas que estão escalando percebem que o site improvisado, o ERP mal configurado e o Salesforce que ninguém sabe usar estão travando o crescimento.{" "}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>A HALLAS.SW entra para resolver — não para complicar.</strong>
            </p>
            <div className={styles.heroBtns}>
              <Button href="/contato">Falar sobre meu caso →</Button>
              <Button href="#perfis" variant="outline">Ver quem atendemos ↓</Button>
            </div>
          </div>

          <div>
            <div className={styles.heroCard}>
              <div className={styles.heroCardTop} />
              <div className={styles.heroCardLabel}>O que a HALLAS.SW resolve</div>
              {[
                { icon: "🌐", label: "Sites · E-commerce · Landing pages", tag: "WEB", color: "var(--blue3)", bg: "var(--surf2)", border: "var(--b1)" },
                { icon: "◈", label: "SAP / ERP — suporte e integração", tag: "SAP", color: "var(--cyan)", bg: "rgba(34,211,238,0.05)", border: "rgba(34,211,238,0.2)" },
                { icon: "⚡", label: "Salesforce — implementação e config", tag: "CRM", color: "#A78BFA", bg: "var(--surf2)", border: "var(--b1)" },
                { icon: "🔧", label: "Manutenção de sistemas existentes", tag: "SUPORTE", color: "var(--gold)", bg: "var(--surf2)", border: "var(--b1)" },
              ].map((item) => (
                <div key={item.label} className={styles.heroCardRow} style={{ background: item.bg, border: `0.5px solid ${item.border}` }}>
                  <span style={{ fontSize: "12px" }}>{item.icon}</span>
                  <span className={styles.heroCardRowText}>{item.label}</span>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "7px", color: item.color, letterSpacing: "0.1em" }}>{item.tag}</span>
                </div>
              ))}
            </div>

            <div className={styles.heroCard}>
              <div className={styles.heroCardLabel}>Como a HALLAS.SW trabalha</div>
              {[
                { text: "Código customizado. Nenhum template ou software de prateleira.", dot: "var(--blue3)" },
                { text: "Quem cria sustenta. O mesmo time que desenvolveu cuida do suporte.", dot: "var(--blue3)" },
                { text: "Diagnóstico gratuito. Entendemos o problema antes de propor qualquer coisa.", dot: "var(--cyan)" },
              ].map((item) => (
                <div key={item.text} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "8px" }}>
                  <div className={styles.dot} style={{ background: item.dot, marginTop: "4px" }} />
                  <span style={{ fontSize: "12px", color: "var(--text2)", lineHeight: 1.6 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* PERFIS */}
      <section id="perfis" className={styles.section}>
        <div className={styles.container}>
          <Eyebrow color="var(--gold)">Quem a HALLAS.SW atende</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Três perfis. </span>
            <span style={{ color: "var(--gold)" }}>Um problema em comum.</span>
          </h2>
          <p className={styles.sectionLead}>
            A tecnologia que não acompanhou o negócio. Seja por crescimento rápido, sistema legado ou falta de suporte técnico real.
          </p>

          <div className={styles.grid3}>
            {[
              {
                icon: "🚀",
                borderColor: "var(--blue)",
                title: "Empresas em crescimento",
                body: "Negócios escalando que percebem que a presença digital e os sistemas não acompanham o ritmo.",
                tags: ["Presença digital", "ERP", "Estrutura escalável"],
                tagColor: "var(--blue3)", tagBg: "rgba(30,111,217,0.1)", tagBorder: "rgba(30,111,217,0.2)",
              },
              {
                icon: "🏭",
                borderColor: "var(--cyan)",
                title: "Empresas com tech defasado",
                body: "Operações estáveis que dependem de sistemas antigos, mal integrados ou que só uma pessoa sabe operar.",
                tags: ["Modernização", "Sistemas legados", "Integração"],
                tagColor: "var(--cyan)", tagBg: "rgba(34,211,238,0.07)", tagBorder: "rgba(34,211,238,0.15)",
              },
              {
                icon: "⚙️",
                borderColor: "var(--gold)",
                title: "Empresas com SAP ou ERP ativo",
                body: "Que precisam de suporte técnico real — não de uma empresa que vai cobrar para descobrir como o sistema funciona.",
                tags: ["SAP S/4HANA", "SAP ECC", "Suporte contínuo"],
                tagColor: "var(--gold)", tagBg: "rgba(212,170,86,0.08)", tagBorder: "rgba(212,170,86,0.2)",
              },
            ].map((p) => (
              <div key={p.title} className={styles.perfilCard} style={{ borderTop: `2px solid ${p.borderColor}` }}>
                <div className={styles.perfilIcon}>{p.icon}</div>
                <div className={styles.perfilTitle}>{p.title}</div>
                <p className={styles.perfilBody}>{p.body}</p>
                <div className={styles.tags}>
                  {p.tags.map((tag) => (
                    <span key={tag} className={styles.tagItem} style={{ color: p.tagColor, background: p.tagBg, border: `0.5px solid ${p.tagBorder}` }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.infoBlock}>
            <div className={styles.infoBlockLabel}>Também vale saber</div>
            <p style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.65 }}>
              Empresas que chegam diretamente para a HALLAS.SW e precisam de{" "}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>marketing, comunicação ou estratégia</strong>{" "}
              são indicadas para agências parceiras — sem perder o atendimento técnico.
            </p>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* SERVIÇOS */}
      <section id="servicos" className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow>Serviços</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Cada serviço resolve </span>
            <span style={{ color: "var(--cyan)" }}>um problema específico.</span>
          </h2>
          <p className={styles.sectionLead}>
            Não trabalhamos com pacotes genéricos. Cada projeto começa pelo diagnóstico do problema real antes de qualquer proposta.
          </p>

          <div className={styles.servicosGrid}>
            {[
              {
                num: "01", icon: "🌐", iconBg: "rgba(30,111,217,0.1)",
                title: "Sites, e-commerce e landing pages",
                body: "Construção ou reformulação completa. Código customizado para o seu negócio — não template adaptado.",
                items: ["Sites institucionais com performance real", "E-commerce integrado com estoque e pagamento", "Landing pages de alta conversão", "Manutenção e evolução contínua"],
              },
              {
                num: "02", icon: "◈", iconBg: "rgba(34,211,238,0.08)",
                title: "Suporte e integração SAP / ERP",
                body: "Manutenção, otimização e integração de sistemas SAP e ERP com outros sistemas da empresa.",
                items: ["SAP S/4HANA e SAP ECC", "Integração com sistemas externos via API", "Otimização de processos e módulos", "Suporte técnico contínuo"],
              },
              {
                num: "03", icon: "⚡", iconBg: "rgba(167,139,250,0.1)",
                title: "Salesforce configurado para funcionar",
                body: "Implementação e customização para o processo real do seu time — não só a licença instalada.",
                items: ["Implementação do zero ou reconfiguração", "Customização para o processo da empresa", "Integração com outros sistemas", "Treinamento da equipe incluso"],
              },
              {
                num: "04", icon: "🔧", iconBg: "rgba(212,170,86,0.08)",
                title: "Manutenção de sistemas existentes",
                body: "Sistemas herdados que ninguém quer mexer, mas precisam funcionar. A HALLAS.SW assume, mapeia e estabiliza.",
                items: ["Mapeamento e documentação do sistema", "Estabilização e correção de bugs críticos", "Evolução gradual e segura", "Transferência de conhecimento para a equipe"],
              },
            ].map((svc) => (
              <div key={svc.num} className={styles.servicoCard}>
                <div className={styles.servicoIcon} style={{ background: svc.iconBg }}>{svc.icon}</div>
                <div>
                  <div className={styles.servicoNum}>{svc.num}</div>
                  <div className={styles.servicoTitle}>{svc.title}</div>
                  <p className={styles.servicoBody}>{svc.body}</p>
                  {svc.items.map((item) => (
                    <div key={item} className={styles.servicoItem}>
                      <div className={styles.servicoItemDot} />
                      <span className={styles.servicoItemText}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* COMO COMEÇAR */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Eyebrow>Como começar</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Projeto ou </span>
            <span style={{ color: "var(--cyan)" }}>parceria contínua.</span>
          </h2>
          <p className={styles.sectionLead}>
            Dependendo do que você precisa, o modelo de trabalho muda. A primeira conversa é sempre gratuita.
          </p>

          <div className={styles.comecaGrid}>
            <div>
              {[
                {
                  label: "PROJETO FECHADO", labelColor: "var(--blue3)", borderColor: "var(--blue)",
                  title: "Início, meio e fim definidos.",
                  body: "Para quem tem um problema específico para resolver — um site novo, uma migração SAP, uma implementação de Salesforce.",
                  items: ["Diagnóstico gratuito antes da proposta", "Escopo detalhado e prazo acordado", "Entrega com documentação completa", "Suporte pós-entrega incluso por 30 dias"],
                },
                {
                  label: "PARCERIA MENSAL", labelColor: "var(--gold)", borderColor: "var(--gold)",
                  title: "Tech contínua sem contratar dev.",
                  body: "Para empresas que precisam de suporte técnico recorrente. O time da HALLAS.SW vira o tech da empresa.",
                  items: ["Horas mensais dedicadas à empresa", "Prioridade no atendimento", "Relatório mensal de atividades", "Revisão de escopo a cada 3 meses"],
                },
              ].map((op) => (
                <div key={op.label} className={styles.opcaoCard} style={{ borderLeft: `2px solid ${op.borderColor}` }}>
                  <div className={styles.opcaoLabel} style={{ color: op.labelColor }}>{op.label}</div>
                  <div className={styles.opcaoTitle}>{op.title}</div>
                  <p className={styles.opcaoBody}>{op.body}</p>
                  {op.items.map((item) => (
                    <div key={item} className={styles.opcaoItem}>
                      <span className={styles.opcaoArrow}>→</span>
                      <span className={styles.opcaoItemText}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div>
              <div className={styles.processoLabel}>O processo do primeiro contato</div>
              {[
                { num: "01", title: "Você envia o contexto", body: "O que está acontecendo, qual sistema está envolvido e o que precisa resolver." },
                { num: "02", title: "A HALLAS.SW responde em até 1 dia útil", body: "Quem lê é quem vai trabalhar no projeto. Sem triagem, sem atendente que vai repassar." },
                { num: "03", title: "Conversa técnica gratuita", body: "Diagnóstico honesto antes de qualquer proposta — se a solução simples resolve, falamos isso." },
                { num: "04", title: "Proposta específica para o seu caso", body: "Não mandamos PDF com 12 serviços. A proposta é para o problema que você tem." },
              ].map((step, i) => (
                <div key={step.num} className={styles.processoStep} style={{ borderBottom: i < 3 ? "0.5px solid var(--b1)" : "none" }}>
                  <div className={styles.processoStepNum}>{step.num}</div>
                  <div>
                    <div className={styles.processoStepTitle}>{step.title}</div>
                    <p className={styles.processoStepBody}>{step.body}</p>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: "32px" }}>
                <Button href="/contato">Falar sobre meu caso →</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* CTA */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <div>
              <Eyebrow color="var(--gold)">Pronto para começar?</Eyebrow>
              <div className={styles.ctaTitle}>A primeira conversa é sempre gratuita.</div>
              <p className={styles.ctaSub}>Conta o que está acontecendo. A gente entende o problema antes de propor qualquer coisa.</p>
            </div>
            <div className={styles.ctaRight}>
              <Button href="/contato">Falar sobre meu caso →</Button>
              <span className={styles.ctaHint}>Retorno em até 1 dia útil</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}