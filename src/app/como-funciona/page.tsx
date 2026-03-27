import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import styles from "./page.module.css";

export const metadata = {
  title: "HALLAS.SOFTWARE — Como Funciona",
  description: "Entenda como a HALLAS.SW trabalha com agências e empresas. Processo direto, sem intermediário.",
};

export default function ComoFunciona() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOrb} />
        <div className={styles.heroInner}>
          <Eyebrow>Como funciona</Eyebrow>
          <h1 className={styles.h1}>
            <div style={{ color: "var(--text)" }}>Construímos.</div>
            <div style={{ color: "var(--text3)" }}>Explicamos.</div>
            <div style={{ color: "var(--cyan)" }}>Ficamos.</div>
          </h1>
          <p className={styles.heroSub}>
            Do primeiro contato à entrega — e depois dela. O processo da HALLAS.SW é direto, sem burocracia e com acesso total a quem está fazendo o trabalho.
          </p>
          <div className={styles.heroBtns}>
            <Button href="#agencias">Ver processo para agências →</Button>
            <Button href="#empresas" variant="outline">Ver processo para empresas ↓</Button>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* PROCESSO AGÊNCIAS */}
      <section id="agencias" className={styles.section}>
        <div className={styles.container}>
          <Eyebrow>Para agências</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Do briefing à </span>
            <span style={{ color: "var(--cyan)" }}>entrega white-label.</span>
          </h2>
          <p className={styles.sectionLead}>
            Como funciona cada etapa quando uma agência parceira traz um projeto para a HALLAS.SW executar.
          </p>

          <div>
            {[
              {
                num: "01", label: "BRIEFING",
                title: "A agência passa o contexto",
                body: "O que o cliente precisa, qual sistema está envolvido e qual é o prazo real. Sem formulário de 40 campos, sem reunião de alinhamento antes de entender o problema.",
                items: ["O que precisa ser feito — site, integração SAP, Salesforce, manutenção", "Prazo real que o cliente espera — não o prazo otimista", "Contexto técnico do cliente se houver — sistemas existentes, integrações"],
                tags: ["Canal da agência", "Sem formulário extenso"],
              },
              {
                num: "02", label: "DIAGNÓSTICO",
                title: "Mapeamento e proposta em até 24h",
                body: "A HALLAS.SW mapeia o que está envolvido, o que pode ser feito e o que não pode. Se o projeto é maior do que parece, falamos antes de começar — não depois.",
                items: ["Escopo detalhado com o que vai ser entregue", "Prazo realista — não o prazo que o cliente quer ouvir", "Valor claro, sem surpresa no meio do projeto"],
                tags: ["24h de retorno", "Escopo real"],
              },
              {
                num: "03", label: "EXECUÇÃO",
                title: "Desenvolvimento com acesso direto",
                body: "A agência tem um canal direto com quem está desenvolvendo. Updates no ritmo combinado. Se algo mudar, a agência sabe antes — não descobre na entrega.",
                items: ["Comunicação direta com o desenvolvedor responsável", "Sem intermediário que não entende o problema técnico", "Updates proativos — não só quando perguntado"],
                tags: ["Acesso direto", "Updates regulares"],
              },
              {
                num: "04", label: "ENTREGA",
                title: "Com a marca da agência",
                body: "O projeto é entregue para a agência apresentar ao cliente. Nenhuma menção à HALLAS.SW no código, documentação ou comunicação.",
                items: ["Código documentado e organizado", "White-label completo — sem rastro da HALLAS.SW", "Transferência de acesso e credenciais para a agência"],
                tags: ["White-label completo"],
              },
              {
                num: "05", label: "PÓS-ENTREGA",
                title: "Suporte disponível para a agência",
                body: "A agência pode acionar a HALLAS.SW para qualquer necessidade pós-entrega — correções, evoluções, dúvidas técnicas.",
                items: ["Suporte técnico via canal da agência", "Evoluções e melhorias quando necessário", "Mesmo time que desenvolveu — sem repassar para outro"],
                tags: ["Suporte real", "Mesmo time"],
              },
            ].map((step) => (
              <div key={step.num} className={styles.processoStep}>
                <div className={styles.processoNumWrap}>
                  <div className={styles.processoNum}>{step.num}</div>
                  <div className={styles.processoLabel}>{step.label}</div>
                </div>
                <div className={styles.processoCard}>
                  <div className={styles.processoCardTop} />
                  <div className={styles.processoCardTitle}>{step.title}</div>
                  <p className={styles.processoCardBody}>{step.body}</p>
                  {step.items.map((item) => (
                    <div key={item} className={styles.processoCardItem}>
                      <div className={styles.dot} />
                      <span className={styles.processoCardItemText}>{item}</span>
                    </div>
                  ))}
                  <div className={styles.processoTags}>
                    {step.tags.map((tag) => (
                      <span key={tag} className={styles.processoTag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* PROCESSO EMPRESAS */}
      <div id="empresas" className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow color="var(--gold)">Para empresas</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Do problema à </span>
            <span style={{ color: "var(--gold)" }}>solução que funciona.</span>
          </h2>
          <p className={styles.sectionLead}>
            Como a HALLAS.SW trabalha quando uma empresa chega diretamente — seja para um projeto pontual ou uma parceria contínua.
          </p>

          <div className={styles.stepsGrid5}>
            {[
              { num: "01 · CONTATO", title: "Você conta o que está acontecendo", body: "Sem formulário extenso. Só o contexto do problema — qual sistema, o que não funciona, qual prazo faz sentido." },
              { num: "02 · RETORNO", title: "Resposta em até 1 dia útil", body: "Quem lê a mensagem é quem vai trabalhar no projeto. Sem triagem, sem atendente que vai repassar." },
              { num: "03 · DIAGNÓSTICO", title: "Conversa técnica gratuita", body: "A HALLAS.SW entende o problema a fundo antes de propor qualquer coisa. Diagnóstico sempre gratuito." },
              { num: "04 · PROPOSTA", title: "Específica para o seu caso", body: "Não mandamos PDF genérico. A proposta é para o problema que você tem — com escopo claro e prazo realista." },
              { num: "05 · EXECUÇÃO", title: "Projeto fechado ou parceria mensal", body: "Dependendo do que a empresa precisa, pode ser um projeto com início e fim ou suporte técnico contínuo." },
            ].map((step) => (
              <div key={step.num} className={styles.stepCard}>
                <div className={styles.stepNum}>{step.num}</div>
                <div className={styles.stepTitle}>{step.title}</div>
                <p className={styles.stepBody}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* COMPARATIVO */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Eyebrow>Comparativo</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Mercado vs </span>
            <span style={{ color: "var(--cyan)" }}>HALLAS.SW.</span>
          </h2>

          <div className={styles.compGrid}>
            <div className={`${styles.compCol} ${styles.compColLeft}`}>
              <div className={styles.compHeader}>
                <div className={styles.compDot} style={{ background: "rgba(226,75,74,0.7)" }} />
                <div className={styles.compTitle}>Como o mercado costuma funcionar</div>
              </div>
              {[
                "Proposta enviada antes de entender o problema",
                "Intermediário entre o cliente e quem desenvolve",
                "Template adaptado vendido como solução customizada",
                "Surpresa no prazo — atraso comunicado na véspera",
                "Suporte que some após a entrega",
                "Lock-in — código que só a empresa desenvolvedora mantém",
              ].map((item) => (
                <div key={item} className={styles.compItem}>
                  <div className={styles.compItemDot} style={{ background: "rgba(226,75,74,0.6)" }} />
                  <span className={styles.compItemText}>{item}</span>
                </div>
              ))}
            </div>

            <div className={`${styles.compCol} ${styles.compColRight}`}>
              <div className={styles.compHeader}>
                <div className={styles.compDot} style={{ background: "var(--green)" }} />
                <div className={styles.compTitle}>Como a HALLAS.SW funciona</div>
              </div>
              {[
                "Diagnóstico gratuito antes de qualquer proposta",
                "Acesso direto a quem desenvolve — sem intermediário",
                "Código customizado escrito para o problema específico",
                "Transparência no andamento — você sabe antes se algo muda",
                "Suporte real pós-entrega — o mesmo time que desenvolveu",
                "Código que o cliente possui — documentado, sem lock-in",
              ].map((item) => (
                <div key={item} className={styles.compItem}>
                  <div className={styles.compItemDot} style={{ background: "var(--green)" }} />
                  <span className={styles.compItemText}><strong style={{ color: "var(--text)", fontWeight: 500 }}>{item}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* PROMESSAS */}
      <div className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow>Nossas promessas</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>O que você pode sempre esperar </span>
            <span style={{ color: "var(--cyan)" }}>da HALLAS.SW.</span>
          </h2>
          <p className={styles.sectionLead}>Não são valores de parede. São compromissos concretos em cada projeto.</p>

          <div className={styles.promessasGrid}>
            {[
              { icon: "🎯", title: "Diagnóstico antes da proposta", body: "Sempre. Sem exceção. Não enviamos proposta sem entender o problema de verdade." },
              { icon: "⏱", title: "Retorno em até 1 dia útil", body: "Para o primeiro contato e para qualquer dúvida durante o projeto. Quem responde é quem está desenvolvendo." },
              { icon: "📢", title: "Transparência quando algo muda", body: "Prazo, escopo, complexidade — se algo mudar, você sabe antes. Nunca na véspera da entrega." },
              { icon: "🔧", title: "Suporte real após a entrega", body: "O mesmo time que desenvolveu continua disponível. Suporte direto — não um formulário de chamados." },
            ].map((p) => (
              <div key={p.title} className={styles.promessaCard}>
                <div className={styles.promessaIcon}>{p.icon}</div>
                <div className={styles.promessaTitle}>{p.title}</div>
                <p className={styles.promessaBody}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* CTA */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <div>
              <Eyebrow>Pronto para começar?</Eyebrow>
              <div className={styles.ctaTitle}>O processo começa com uma conversa.</div>
              <p className={styles.ctaSub}>Conta o que está acontecendo. A HALLAS.SW entende o problema antes de propor qualquer coisa.</p>
            </div>
            <div className={styles.ctaRight}>
              <Button href="/contato">Falar com a gente →</Button>
              <span className={styles.ctaHint}>Retorno em até 1 dia útil</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}