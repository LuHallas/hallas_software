import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Nav />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroOrb1} />
        <div className={styles.heroOrb2} />
        <div className={styles.heroGrid}>
          <div>
            <div className={styles.badge}>
              <div className={styles.badgeDot} />
              <span className={styles.badgeText}>Parceiro técnico para agências e empresas</span>
            </div>

            <h1 className={styles.h1}>
              <div className={styles.h1Solid}>O time de</div>
              <div className={styles.h1Outline}>tecnologia</div>
              <div className={styles.h1Blue}>que faltava.</div>
            </h1>

            <p className={styles.heroSub}>
              A HALLAS.SW resolve o que a agência não tem internamente e o que a empresa não consegue manter sozinha.{" "}
              <strong style={{ color: "var(--text)", fontWeight: 500 }}>Sites, sistemas, SAP, ERP e Salesforce</strong>{" "}
              — entregues por quem entende o que está fazendo.
            </p>

            <div className={styles.heroBtns}>
              <Button href="/contato">Falar sobre seu projeto →</Button>
              <Button href="/agencias" variant="outline">Como trabalhamos ↗</Button>
            </div>

            <div className={styles.stats}>
              {[
                { val: "SAP", unit: "+ ERP", label: "Integração" },
                { val: "Web", unit: "+ E-com", label: "Digital" },
                { val: "White", unit: "-label", label: "Para agências" },
              ].map((stat, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "32px" }}>
                  {i > 0 && <div className={styles.statDivider} />}
                  <div>
                    <div className={styles.statVal}>
                      {stat.val}<span className={styles.statUnit}>{stat.unit}</span>
                    </div>
                    <div className={styles.statLabel}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CARD DIREITA */}
          <div className={styles.heroCards}>
            <div className={styles.card}>
              <div className={styles.cardTopLine} />
              <div className={styles.cardLabel}>Integration layer · ativo</div>
              {[
                { label: "Salesforce CRM", tag: "ativo", tagColor: "var(--cyan)", bg: "rgba(34,211,238,0.05)", border: "rgba(34,211,238,0.2)", dotColor: "var(--cyan)" },
                { label: "SAP S/4HANA", tag: "sync", tagColor: "var(--blue3)", bg: "var(--surf2)", border: "var(--b1)", dotColor: "var(--blue3)" },
                { label: "Web / E-com", tag: "live", tagColor: "var(--green)", bg: "var(--surf2)", border: "var(--b1)", dotColor: "var(--green)" },
                { label: "ERP Core", tag: "sync", tagColor: "var(--blue3)", bg: "var(--surf2)", border: "var(--b1)", dotColor: "var(--blue3)" },
              ].map((row) => (
                <div key={row.label} className={styles.cardRow} style={{ background: row.bg, border: `0.5px solid ${row.border}` }}>
                  <div className={styles.dot} style={{ background: row.dotColor }} />
                  <span className={styles.cardRowLabel}>{row.label}</span>
                  <span className={styles.tag} style={{ color: row.tagColor, background: "rgba(34,211,238,0.08)", border: `0.5px solid ${row.border}` }}>{row.tag}</span>
                </div>
              ))}
            </div>

            <div className={styles.card}>
              <div className={styles.cardLabel}>Serviços disponíveis</div>
              {[
                { icon: "🌐", label: "Sites · E-commerce · Landing Pages", tag: "WEB", color: "var(--blue3)" },
                { icon: "⚙️", label: "Suporte e migração SAP / ERP", tag: "SYSTEMS", color: "var(--cyan)" },
                { icon: "⚡", label: "Integração Salesforce", tag: "CRM", color: "#A78BFA" },
                { icon: "🔧", label: "Manutenção de sistemas", tag: "SUPORTE", color: "var(--gold)" },
              ].map((svc) => (
                <div key={svc.label} className={styles.cardRow} style={{ background: "var(--surf2)", border: "0.5px solid var(--b1)" }}>
                  <span style={{ fontSize: "12px" }}>{svc.icon}</span>
                  <span className={styles.cardRowLabel}>{svc.label}</span>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "7px", color: svc.color, letterSpacing: "0.1em" }}>{svc.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className={styles.marqueeWrap}>
        <div className={styles.marqueeTrack}>
          {[
            { text: "SAP S/4HANA", hl: true },
            { text: "Salesforce CRM", hl: false },
            { text: "E-commerce", hl: true },
            { text: "ERP Integration", hl: false },
            { text: "White-label para agências", hl: false },
            { text: "React · Next.js", hl: true },
            { text: "Node.js · TypeScript", hl: false },
            { text: "Manutenção contínua", hl: false },
            { text: "SAP ECC", hl: true },
            { text: "Landing Pages", hl: false },
            { text: "APIs REST", hl: false },
            { text: "Angular · Vue.js", hl: true },
            { text: "SAP S/4HANA", hl: true },
            { text: "Salesforce CRM", hl: false },
            { text: "E-commerce", hl: true },
            { text: "ERP Integration", hl: false },
            { text: "White-label para agências", hl: false },
            { text: "React · Next.js", hl: true },
            { text: "Node.js · TypeScript", hl: false },
            { text: "Manutenção contínua", hl: false },
            { text: "SAP ECC", hl: true },
            { text: "Landing Pages", hl: false },
            { text: "APIs REST", hl: false },
            { text: "Angular · Vue.js", hl: true },
          ].map((item, i) => (
            <div key={i} className={styles.marqueeItem}>
              <div className={styles.dot} style={{ background: item.hl ? "var(--cyan)" : "var(--blue)" }} />
              <span className={styles.marqueeText} style={{ color: item.hl ? "var(--blue3)" : "var(--text3)" }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* PARA AGÊNCIAS */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Eyebrow>Para agências de marketing</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Você vende. </span>
            <span style={{ color: "var(--text3)" }}>A HALLAS.SW </span>
            <span style={{ color: "var(--cyan)" }}>entrega.</span>
          </h2>
          <p className={styles.sectionLead}>
            Seu cliente pediu um site, uma integração SAP ou precisou mexer no Salesforce. Você não quer recusar — mas também não tem o tech internamente. A HALLAS.SW é o braço técnico que resolve isso, sem aparecer se você não quiser.
          </p>

          <div className={styles.grid3}>
            {[
              { num: "01", icon: "🌐", iconBg: "rgba(30,111,217,0.1)", title: "Desenvolvimento web white-label", body: "Sites, landing pages e e-commerce entregues com a marca da agência. O cliente final não precisa saber que a HALLAS.SW existe." },
              { num: "02", icon: "◈", iconBg: "rgba(34,211,238,0.08)", title: "Tech que a agência não tem", body: "SAP, ERP, Salesforce — quando o cliente pede isso, a agência que não tem tech perde o projeto. A HALLAS.SW entra para que você nunca precise recusar." },
              { num: "03", icon: "🔧", iconBg: "rgba(124,92,252,0.1)", title: "Manutenção dos clientes", body: "Projetos que a agência entregou e agora precisam de alguém para manter. A HALLAS.SW assume o suporte técnico." },
            ].map((card) => (
              <div key={card.num} className={styles.serviceCard}>
                <div className={styles.cardNum}>{card.num}</div>
                <div className={styles.cardIcon} style={{ background: card.iconBg }}>{card.icon}</div>
                <div className={styles.cardTitle}>{card.title}</div>
                <p className={styles.cardBody}>{card.body}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Button href="/agencias">Ver tudo para agências →</Button>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* COMO FUNCIONA */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <div className={styles.grid2}>
            <div style={{ position: "sticky", top: "80px" }}>
              <Eyebrow>Processo</Eyebrow>
              <h2 className={styles.h2}>
                <span style={{ color: "var(--text)" }}>Construímos.</span><br />
                <span style={{ color: "var(--blue3)" }}>Explicamos.</span><br />
                <span style={{ color: "var(--cyan)" }}>Ficamos.</span>
              </h2>
              <p className={styles.sectionLead}>
                Sem reunião de alinhamento antes de escrever uma linha de código. Cada projeto começa pelo problema real.
              </p>
              <Button href="/como-funciona">Ver processo completo →</Button>
            </div>

            <div>
              {[
                { num: "01", title: "Você traz o contexto real", body: "Qual sistema está envolvido, o que está falhando e qual é o prazo real. Sem formulários de 40 campos." },
                { num: "02", title: "Diagnóstico técnico honesto", body: "Mapeamos o que está envolvido, o que pode ser feito e o que não pode. Se a solução simples resolve, falamos isso." },
                { num: "03", title: "Execução com acesso direto", body: "Você fala com quem está construindo. Nenhum intermediário que não entende o problema técnico." },
                { num: "04", title: "Entrega e continuidade", body: "O projeto entregue é o começo, não o fim. Suporte disponível, evoluções quando necessário." },
              ].map((step, i) => (
                <div key={step.num} style={{ padding: "28px 0", borderBottom: i < 3 ? "0.5px solid var(--b2)" : "none", display: "grid", gridTemplateColumns: "48px 1fr", gap: "20px" }}>
                  <div style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "28px", fontWeight: 700, color: "var(--b2)", lineHeight: 1 }}>{step.num}</div>
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 600, color: "var(--text)", marginBottom: "8px" }}>{step.title}</div>
                    <p style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.7 }}>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* PARA EMPRESAS */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Eyebrow color="var(--gold)">Para empresas</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Pronto para </span>
            <span style={{ color: "var(--text3)" }}>o próximo </span>
            <span style={{ color: "var(--gold)" }}>nível?</span>
          </h2>
          <p className={styles.sectionLead}>
            Empresas que estão escalando percebem que o site improvisado, o ERP mal configurado e o Salesforce que ninguém sabe usar estão travando o crescimento.
          </p>

          <div className={styles.grid3}>
            {[
              { icon: "🌐", iconBg: "rgba(30,111,217,0.1)", title: "Sites, e-commerce e landing pages", body: "Construção ou reformulação. Código customizado para crescer junto com o negócio." },
              { icon: "◈", iconBg: "rgba(34,211,238,0.08)", title: "Suporte e integração SAP / ERP", body: "Manutenção e otimização. Sem precisar explicar do zero como o sistema funciona." },
              { icon: "⚡", iconBg: "rgba(167,139,250,0.1)", title: "Salesforce configurado", body: "Implementação e customização para o processo real do time — não só a licença." },
            ].map((svc) => (
              <div key={svc.title} className={styles.serviceCard}>
                <div className={styles.cardIcon} style={{ background: svc.iconBg }}>{svc.icon}</div>
                <div className={styles.cardTitle}>{svc.title}</div>
                <p className={styles.cardBody}>{svc.body}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Button href="/empresas" >Ver tudo para empresas →</Button>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* DIFERENCIAIS */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow color="var(--purple)">Por que a HALLAS.SW</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>O que muda quando </span>
            <span style={{ color: "#A78BFA" }}>você tem o parceiro certo.</span>
          </h2>
          <p className={styles.sectionLead}>
            Não é sobre ter o maior portfólio. É sobre trabalhar com quem entende o problema antes de propor a solução.
          </p>

          <div className={styles.grid3}>
            {[
              { icon: "🎯", title: "Execução sem intermediário", body: "Quem faz é quem fala com você. Acesso direto à pessoa que resolve — sem gerente de projetos no meio." },
              { icon: "🔍", title: "Diagnóstico antes da proposta", body: "Não enviamos proposta sem entender o problema. Se a solução simples resolve, não vamos complicar." },
              { icon: "🤝", title: "White-label real para agências", body: "Operamos invisíveis quando a agência precisa. Sem conflito de interesse, sem tentar pegar o cliente." },
              { icon: "⚡", title: "SAP e sistemas críticos", body: "ERP e SAP são sistemas que a maioria das empresas web não toca. A HALLAS.SW entra onde outros evitam." },
              { icon: "📈", title: "Código que escala", body: "O que construímos cresce junto com a empresa. Sem template que trava, sem código que só uma pessoa entende." },
              { icon: "🔗", title: "Ecossistema de parceiros", body: "Quando o cliente precisa de algo que não fazemos, não deixamos sem indicação." },
            ].map((card) => (
              <div key={card.title} className={styles.serviceCard}>
                <div style={{ fontSize: "24px", marginBottom: "16px" }}>{card.icon}</div>
                <div className={styles.cardTitle}>{card.title}</div>
                <p className={styles.cardBody}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* CTA CONTATO */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <div>
              <Eyebrow>Pronto para começar?</Eyebrow>
              <div className={styles.ctaTitle}>Vamos conversar sobre o seu caso.</div>
              <p className={styles.ctaSub}>
                A primeira conversa é sempre gratuita. Conta o que está acontecendo — a HALLAS.SW entende o problema antes de propor qualquer coisa.
              </p>
            </div>
            <div className={styles.ctaRight}>
              <Button href="/contato">Falar com a gente →</Button>
              <span className={styles.ctaHint}>Retorno em até 1 dia útil</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}