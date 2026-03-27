import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Eyebrow from "@/components/ui/Eyebrow";
import ContactForm from "@/components/ui/ContactForm";
import styles from "./page.module.css";

export const metadata = {
  title: "HALLAS.SOFTWARE — Contato",
  description: "Fale com a HALLAS.SW. Retorno em até 1 dia útil. Diagnóstico gratuito antes de qualquer proposta.",
};

export default function Contato() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOrb} />
        <div className={styles.heroInner}>
          <Eyebrow>Contato</Eyebrow>
          <h1 className={styles.h1}>
            <div style={{ color: "var(--text)" }}>Vamos conversar</div>
            <div style={{ color: "var(--text3)" }}>sobre o</div>
            <div style={{ color: "var(--cyan)" }}>seu caso.</div>
          </h1>
          <p className={styles.heroSub}>
            A primeira conversa é sempre gratuita. Conta o que está acontecendo — a HALLAS.SW entende o problema antes de propor qualquer coisa.
          </p>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* FORMULÁRIO */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.formGrid}>

            {/* FORM */}
            <div>
              <Eyebrow>Envie uma mensagem</Eyebrow>
              <ContactForm />
            </div>

            {/* SIDEBAR */}
            <div className={styles.sidebar}>
              <div className={styles.sidebarItem}>
                <div className={styles.sidebarLabel}>Para agências</div>
                <div className={styles.sidebarVal}>Braço técnico white-label</div>
                <div className={styles.sidebarSub}>Seu cliente não precisa saber que a HALLAS.SW existe — a não ser que você queira apresentar como diferencial.</div>
              </div>

              <div className={styles.sidebarItem}>
                <div className={styles.sidebarLabel}>Para empresas</div>
                <div className={styles.sidebarVal}>Projeto ou parceria contínua</div>
                <div className={styles.sidebarSub}>Pode ser um projeto com início e fim, ou suporte mensal. Depende do que você precisa.</div>
              </div>

              <div className={styles.sidebarItem}>
                <div className={styles.sidebarLabel}>Retorno</div>
                <div className={styles.sidebarVal}>Até 1 dia útil</div>
                <div className={styles.sidebarSub}>Quem lê a mensagem é quem vai trabalhar no projeto. Sem triagem.</div>
              </div>

              <div className={styles.sidebarItem}>
                <div className={styles.sidebarLabel}>WhatsApp</div>
                <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.sidebarLink} style={{ color: "var(--green)" }}>
                  (15) 9 9750-9313
                </a>
                <div className={styles.sidebarSub}>Clique para abrir conversa.</div>
              </div>

              <div className={styles.sidebarItem}>
                <div className={styles.sidebarLabel}>E-mail</div>
                <a href="mailto:contato@hallassoftware.com.br" className={styles.sidebarLink} style={{ color: "var(--blue3)" }}>
                  contato@hallassoftware.com.br
                </a>
                <div className={styles.sidebarSub}>Para projetos mais detalhados ou envio de briefing completo.</div>
              </div>

              <div className={styles.sidebarCard}>
                <div className={styles.sidebarCardTitle}>Sem proposta genérica.</div>
                <div className={styles.sidebarCardBody}>
                  Depois do primeiro contato, a gente entende o que você precisa antes de propor qualquer coisa. Não mandamos PDF com 12 serviços que não se aplicam ao seu caso.
                </div>
              </div>

              <div className={styles.processoCard}>
                <div className={styles.processoCardLabel}>O que acontece depois do envio</div>
                {[
                  { num: "01", title: "Leitura pela equipe técnica", body: "Quem lê é quem vai trabalhar no projeto — não um atendente." },
                  { num: "02", title: "Retorno em até 1 dia útil", body: "Com perguntas técnicas específicas ou proposta de conversa." },
                  { num: "03", title: "Conversa técnica gratuita", body: "Diagnóstico antes de qualquer proposta — sempre." },
                  { num: "04", title: "Proposta específica", body: "Para o seu problema — não para o problema genérico." },
                ].map((step) => (
                  <div key={step.num} className={styles.processoStep}>
                    <div className={styles.processoStepNum}>{step.num}</div>
                    <div>
                      <div className={styles.processoStepTitle}>{step.title}</div>
                      <div className={styles.processoStepBody}>{step.body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TIPOS */}
          <div className={styles.tiposGrid}>
            {[
              {
                icon: "🤝",
                borderColor: "var(--cyan)",
                labelColor: "var(--cyan)",
                label: "Para agências",
                title: "Parceria white-label",
                body: "Seu cliente, sua marca, nossa execução. White-label completo sem conflito de interesse.",
                items: ["Desenvolvimento web e e-commerce", "SAP, ERP e Salesforce", "Manutenção de sistemas", "White-label completo"],
              },
              {
                icon: "🏢",
                borderColor: "var(--gold)",
                labelColor: "var(--gold)",
                label: "Para empresas",
                title: "Projeto ou suporte contínuo",
                body: "Diagnóstico gratuito sempre. Projeto fechado ou parceria mensal.",
                items: ["Diagnóstico gratuito", "Projeto fechado ou mensal", "Código customizado", "Suporte pós-entrega real"],
              },
              {
                icon: "🔗",
                borderColor: "var(--blue3)",
                labelColor: "var(--blue3)",
                label: "Parcerias",
                title: "Ecossistema mútuo",
                body: "Indicação bidirecional, sem conflito de interesse, com transparência dos dois lados.",
                items: ["Indicação bidirecional", "Sem conflito de interesse", "Transparência total", "Crescimento junto"],
              },
            ].map((tipo) => (
              <div key={tipo.title} className={styles.tipoCard} style={{ borderTop: `2px solid ${tipo.borderColor}` }}>
                <div className={styles.tipoIcon}>{tipo.icon}</div>
                <div className={styles.tipoLabel} style={{ color: tipo.labelColor }}>{tipo.label}</div>
                <div className={styles.tipoTitle}>{tipo.title}</div>
                <p className={styles.tipoBody}>{tipo.body}</p>
                {tipo.items.map((item) => (
                  <div key={item} className={styles.tipoItem}>
                    <span className={styles.tipoItemArrow}>→</span>
                    <span className={styles.tipoItemText}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* FAQ */}
      <div className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Antes de entrar </span>
            <span style={{ color: "var(--cyan)" }}>em contato.</span>
          </h2>

          <div className={styles.faqGrid}>
            {[
              { q: "Quanto tempo leva para receber retorno?", a: "Até 1 dia útil. Quem responde é quem vai trabalhar no projeto — não um atendente que vai repassar depois." },
              { q: "O diagnóstico custa alguma coisa?", a: "Não. A conversa inicial de diagnóstico é sempre gratuita. Só propomos depois de entender o problema de verdade." },
              { q: "Preciso saber qual tecnologia preciso antes de entrar em contato?", a: "Não. Se você não sabe qual tecnologia está envolvida, a HALLAS.SW mapeia com você durante a conversa técnica." },
              { q: "Vocês atendem projetos de qualquer tamanho?", a: "Avaliamos caso a caso. Se o projeto estiver fora do nosso escopo real, falamos antes — não aceitamos o que não conseguimos entregar bem." },
              { q: "Como funciona para agências em modo white-label?", a: "A comunicação fica entre HALLAS.SW e agência. O cliente final nunca sabe que a HALLAS.SW existiu — a não ser que você queira apresentar." },
              { q: "É possível ter suporte contínuo após a entrega?", a: "Sim. Oferecemos tanto projetos fechados quanto parcerias mensais. O suporte pós-entrega é real — não um formulário de chamados." },
            ].map((item) => (
              <div key={item.q} className={styles.faqItem}>
                <div className={styles.faqQ}>{item.q}</div>
                <p className={styles.faqA}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}