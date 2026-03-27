import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import styles from "./page.module.css";

export const metadata = {
  title: "HALLAS.SOFTWARE — Tecnologia",
  description: "Stack tecnológico da HALLAS.SW. SAP, ERP, Salesforce, React, Next.js, Node.js e mais.",
};

const techCategories = [
  {
    id: "enterprise",
    label: "Enterprise",
    title: "SAP & ERP",
    icon: "◈",
    iconBg: "rgba(34,211,238,0.08)",
    desc: "Sistemas críticos de negócio. A HALLAS.SW tem experiência real com SAP em ambientes de produção — não aprendizado em sandbox.",
    items: [
      { name: "SAP S/4HANA", desc: "Implementação, customização e suporte em ambientes live.", dot: "var(--cyan)", badge: "CORE", badgeColor: "var(--cyan)", badgeBg: "rgba(34,211,238,0.08)", badgeBorder: "rgba(34,211,238,0.2)" },
      { name: "SAP ECC", desc: "Sistema legado ainda em produção. Suporte e manutenção especializada.", dot: "var(--blue3)", badge: "LEGADO", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: "SAP ABAP", desc: "Linguagem nativa do SAP. Customizações, reports e integrações.", dot: "var(--blue3)", badge: "DEV", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: "Salesforce CRM", desc: "Implementação, customização e integração com o processo real.", dot: "#A78BFA", badge: "CRM", badgeColor: "#A78BFA", badgeBg: "rgba(167,139,250,0.1)", badgeBorder: "rgba(167,139,250,0.2)" },
      { name: "ERP · Integração", desc: "Integração de ERP com sistemas externos via API.", dot: "var(--text3)", badge: "INTEGRAÇÃO", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
      { name: "APIs REST / SOAP", desc: "Conecta SAP, ERP e plataformas web.", dot: "var(--text3)", badge: "API", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    title: "Web & Interface",
    icon: "🌐",
    iconBg: "rgba(74,151,255,0.1)",
    desc: "Interfaces construídas para funcionar, não para impressionar em screenshot. Código limpo e performático.",
    items: [
      { name: "React · Next.js", desc: "Do site estático ao app complexo. SSR, SSG e client-side.", dot: "var(--blue3)", badge: "FRONTEND", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: "Angular", desc: "Framework robusto para aplicações enterprise complexas.", dot: "var(--blue3)", badge: "FRONTEND", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: "Vue.js", desc: "Progressivo e flexível. Bom para dashboards e sistemas internos.", dot: "var(--blue3)", badge: "FRONTEND", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: "TypeScript", desc: "Padrão em todos os projetos frontend. Código tipado e seguro.", dot: "var(--cyan)", badge: "PADRÃO", badgeColor: "var(--cyan)", badgeBg: "rgba(34,211,238,0.08)", badgeBorder: "rgba(34,211,238,0.2)" },
      { name: "HTML · CSS", desc: "Base sólida. Semântico, acessível e sem dependência de framework.", dot: "var(--text3)", badge: "BASE", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
      { name: "E-commerce custom", desc: "E-commerce desenvolvido do zero. Integrado com estoque e pagamento.", dot: "var(--text3)", badge: "E-COM", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    title: "Servidor & APIs",
    icon: "⚡",
    iconBg: "rgba(167,139,250,0.1)",
    desc: "A lógica que sustenta o que o usuário vê. APIs bem desenhadas e código que outra pessoa consegue ler.",
    items: [
      { name: "Node.js", desc: "APIs REST, microserviços e integrações. Escalável para produção.", dot: "var(--blue3)", badge: "BACKEND", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: "Python", desc: "Scripts de automação, processamento de dados e integrações legadas.", dot: "var(--blue3)", badge: "BACKEND", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: ".NET · C#", desc: "Ecossistema Microsoft. Integração com sistemas Windows e enterprise.", dot: "#A78BFA", badge: "BACKEND", badgeColor: "#A78BFA", badgeBg: "rgba(167,139,250,0.1)", badgeBorder: "rgba(167,139,250,0.2)" },
      { name: "GraphQL", desc: "Quando a API precisa de flexibilidade. Queries precisas, sem over-fetching.", dot: "var(--cyan)", badge: "API", badgeColor: "var(--cyan)", badgeBg: "rgba(34,211,238,0.08)", badgeBorder: "rgba(34,211,238,0.2)" },
      { name: "PostgreSQL · MySQL", desc: "Banco relacional para a maioria dos projetos. Estruturado e confiável.", dot: "var(--text3)", badge: "BANCO", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
      { name: "REST APIs", desc: "Padrão para integrações. Documentadas, versionadas e com autenticação.", dot: "var(--text3)", badge: "API", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
    ],
  },
  {
    id: "infra",
    label: "Infraestrutura",
    title: "Cloud & DevOps",
    icon: "🔧",
    iconBg: "rgba(212,170,86,0.08)",
    desc: "O que mantém o sistema no ar e o desenvolvimento organizado. Deploy e monitoramento como parte do processo.",
    items: [
      { name: "Git · GitHub", desc: "Versionamento em todo projeto. Histórico completo e code review.", dot: "var(--cyan)", badge: "PADRÃO", badgeColor: "var(--cyan)", badgeBg: "rgba(34,211,238,0.08)", badgeBorder: "rgba(34,211,238,0.2)" },
      { name: "Docker", desc: "Containers para ambiente consistente. O que roda local roda em produção.", dot: "var(--blue3)", badge: "CONTAINER", badgeColor: "var(--blue3)", badgeBg: "rgba(30,111,217,0.1)", badgeBorder: "rgba(30,111,217,0.2)" },
      { name: "AWS · GCP", desc: "Cloud para hospedagem e serviços gerenciados. Escalável por demanda.", dot: "var(--gold)", badge: "CLOUD", badgeColor: "var(--gold)", badgeBg: "rgba(212,170,86,0.08)", badgeBorder: "rgba(212,170,86,0.2)" },
      { name: "PostgreSQL · MySQL", desc: "Banco relacional estruturado para produção.", dot: "var(--text3)", badge: "BANCO", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
      { name: "CI/CD · Pipelines", desc: "Deploy automatizado com testes. Menos erro humano nas entregas.", dot: "var(--text3)", badge: "DEVOPS", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
      { name: "Nginx · Apache", desc: "Servidores web para produção. Configurados para performance.", dot: "var(--text3)", badge: "SERVER", badgeColor: "var(--text3)", badgeBg: "rgba(255,255,255,0.04)", badgeBorder: "var(--b2)" },
    ],
  },
];

export default function Tecnologia() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOrb} />
        <div className={styles.heroGrid}>
          <div>
            <Eyebrow color="var(--blue3)">Stack tecnológico</Eyebrow>
            <h1 className={styles.h1}>
              <div style={{ color: "var(--text)" }}>As tecnologias</div>
              <div style={{ color: "var(--text3)" }}>presentes em</div>
              <div style={{ color: "var(--blue3)" }}>seu projeto.</div>
            </h1>
            <p className={styles.heroSub}>
              Tudo que está nessa página tem projeto real rodando. Não uma lista de logos para impressionar — tecnologias que usamos no dia a dia e conhecemos a fundo.
            </p>
            <Button href="/contato" >Ver o stack completo →</Button>
          </div>

          {/* CODE CARD */}
          <div className={styles.codeCard}>
            <div className={styles.codeHeader}>
              {["#FF5F56", "#FFBD2E", "#27C93F"].map((c) => (
                <div key={c} className={styles.codeDot} style={{ background: c }} />
              ))}
              <span className={styles.codeTitle}>hallas.config.ts</span>
            </div>
            <div className={styles.codeBody}>
              {[
                { num: "1", parts: [{ text: "// Stack HALLAS.SW", color: "var(--text3)" }] },
                { num: "2", parts: [{ text: "const ", color: "var(--blue3)" }, { text: "stack = {", color: "var(--text2)" }] },
                { num: "3", parts: [{ text: "  enterprise", color: "var(--cyan)" }, { text: ": [", color: "var(--text2)" }] },
                { num: "4", parts: [{ text: "    'SAP S/4HANA'", color: "var(--gold)" }, { text: ", 'SAP ECC',", color: "var(--text2)" }] },
                { num: "5", parts: [{ text: "    'Salesforce'", color: "var(--gold)" }, { text: ", 'ERP',", color: "var(--text2)" }] },
                { num: "6", parts: [{ text: "  ],", color: "var(--text2)" }] },
                { num: "7", parts: [{ text: "  frontend", color: "var(--cyan)" }, { text: ": [", color: "var(--text2)" }] },
                { num: "8", parts: [{ text: "    'React'", color: "var(--gold)" }, { text: ", 'Next.js'", color: "var(--gold)" }, { text: ", 'Angular',", color: "var(--text2)" }] },
                { num: "9", parts: [{ text: "    'Vue.js'", color: "var(--gold)" }, { text: ", 'TypeScript',", color: "var(--text2)" }] },
                { num: "10", parts: [{ text: "  ],", color: "var(--text2)" }] },
                { num: "11", parts: [{ text: "  backend", color: "var(--cyan)" }, { text: ": [", color: "var(--text2)" }] },
                { num: "12", parts: [{ text: "    'Node.js'", color: "var(--gold)" }, { text: ", 'Python'", color: "var(--gold)" }, { text: ", '.NET',", color: "var(--text2)" }] },
                { num: "13", parts: [{ text: "  ],", color: "var(--text2)" }] },
                { num: "14", parts: [{ text: "  infra", color: "var(--cyan)" }, { text: ": [", color: "var(--text2)" }] },
                { num: "15", parts: [{ text: "    'AWS'", color: "var(--gold)" }, { text: ", 'GCP'", color: "var(--gold)" }, { text: ", 'Docker',", color: "var(--text2)" }] },
                { num: "16", parts: [{ text: "  ]", color: "var(--text2)" }] },
                { num: "17", parts: [{ text: "}", color: "var(--text2)" }] },
              ].map((line) => (
                <div key={line.num} className={styles.codeLine}>
                  <span className={styles.codeLineNum}>{line.num}</span>
                  <span className={styles.codeLineContent}>
                    {line.parts.map((part, i) => (
                      <span key={i} style={{ color: part.color }}>{part.text}</span>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.divider} />

      {/* STACK COMPLETO */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Eyebrow color="var(--blue3)">Stack completo</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Tudo que a HALLAS.SW </span>
            <span style={{ color: "var(--blue3)" }}>domina.</span>
          </h2>
          <p className={styles.sectionLead}>
            Cada tecnologia aqui tem projeto rodando em produção. Se está na lista, é porque sabemos o que estamos fazendo.
          </p>

          {techCategories.map((cat) => (
            <div key={cat.id} id={cat.id} className={styles.stackSection}>
              <div className={styles.stackHeader}>
                <div className={styles.stackIcon} style={{ background: cat.iconBg }}>{cat.icon}</div>
                <div>
                  <div className={styles.stackLabel}>{cat.label}</div>
                  <div className={styles.stackTitle}>{cat.title}</div>
                </div>
              </div>
              <p className={styles.stackDesc}>{cat.desc}</p>
              <div className={styles.stackGrid}>
                {cat.items.map((item) => (
                  <div key={item.name} className={styles.techItem}>
                    <div className={styles.techDot} style={{ background: item.dot }} />
                    <div>
                      <div className={styles.techName}>{item.name}</div>
                      <div className={styles.techDesc}>{item.desc}</div>
                      <span className={styles.techBadge} style={{ color: item.badgeColor, background: item.badgeBg, border: `0.5px solid ${item.badgeBorder}` }}>
                        {item.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className={styles.divider} />

      {/* FILOSOFIA */}
      <div className={styles.sectionAlt}>
        <div className={styles.container}>
          <Eyebrow color="var(--blue3)">Filosofia técnica</Eyebrow>
          <h2 className={styles.h2}>
            <span style={{ color: "var(--text)" }}>Como a HALLAS.SW decide </span>
            <span style={{ color: "var(--blue3)" }}>qual tech usar.</span>
          </h2>
          <p className={styles.sectionLead}>
            Tecnologia é meio, não fim. A escolha de stack sempre começa pelo problema — não pela preferência pessoal ou pela novidade do momento.
          </p>

          <div className={styles.filoGrid}>
            {[
              { title: "O problema define a tech — não o contrário", body: "Não existe stack favorita que serve para tudo. A tecnologia escolhida é a que resolve o problema específico com o menor custo de manutenção futuro." },
              { title: "Código que outra pessoa consegue ler", body: "Documentado, comentado onde necessário, sem truques desnecessários. Se o cliente tiver um time de dev, consegue dar continuidade sem depender da HALLAS.SW." },
              { title: "Sem adotar novidade por novidade", body: "A tecnologia mais nova nem sempre é a melhor escolha. Preferimos o que tem comunidade sólida, documentação boa e histórico em produção." },
              { title: "Sem lock-in desnecessário", body: "Evitamos dependências de plataformas proprietárias quando existe alternativa open-source com a mesma qualidade." },
              { title: "Sistemas legados merecem respeito", body: "Código antigo que funciona tem valor. Antes de propor reescrita completa, mapeamos o que pode ser mantido, modernizado ou integrado." },
              { title: "Segurança e performance por padrão", body: "Não são features extras — são requisitos básicos de qualquer entrega. Autenticação correta, dados protegidos e sistema que aguenta a carga." },
            ].map((item) => (
              <div key={item.title} className={styles.filoItem}>
                <span className={styles.filoArrow}>→</span>
                <div>
                  <div className={styles.filoTitle}>{item.title}</div>
                  <p className={styles.filoBody}>{item.body}</p>
                </div>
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
              <Eyebrow color="var(--blue3)">Precisa de uma dessas tecnologias?</Eyebrow>
              <div className={styles.ctaTitle}>Conta o problema. A gente indica a tech certa.</div>
              <p className={styles.ctaSub}>Não começamos pela tecnologia — começamos pelo problema. A stack vem depois do diagnóstico.</p>
            </div>
            <div className={styles.ctaRight}>
              <Button href="/contato">Falar com a gente →</Button>
              <span className={styles.ctaHint}>Diagnóstico sempre gratuito</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}