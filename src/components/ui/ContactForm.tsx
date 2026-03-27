"use client";
import styles from "./ContactForm.module.css";

export default function ContactForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className={styles.form}>
      <div className={styles.row}>
        <div className={styles.group}>
          <label className={styles.label}>Nome</label>
          <input type="text" placeholder="Seu nome completo" className={styles.input} />
        </div>
        <div className={styles.group}>
          <label className={styles.label}>Empresa</label>
          <input type="text" placeholder="Nome da empresa" className={styles.input} />
        </div>
      </div>
      <div className={styles.group}>
        <label className={styles.label}>E-mail</label>
        <input type="email" placeholder="seu@email.com" className={styles.input} />
      </div>
      <div className={styles.group}>
        <label className={styles.label}>Você é</label>
        <select className={styles.select}>
          <option value="">Selecione sua situação...</option>
          <option>Agência buscando parceiro técnico white-label</option>
          <option>Empresa com SAP / ERP precisando de suporte</option>
          <option>Empresa crescendo que precisa de presença digital</option>
          <option>Empresa com Salesforce precisando de configuração</option>
          <option>Outra situação</option>
        </select>
      </div>
      <div className={styles.group}>
        <label className={styles.label}>Contexto do projeto</label>
        <textarea placeholder="O que está acontecendo e o que precisa resolver. Quanto mais contexto, melhor." className={styles.textarea} />
      </div>
      <div className={styles.footer}>
        <a href="https://wa.me/5515997509313" target="_blank" rel="noopener noreferrer" className={styles.submit}>
          Enviar mensagem pelo WhatsApp →
        </a>
        <span className={styles.hint}>Retorno em até 1 dia útil</span>
      </div>
    </form>
  );
}