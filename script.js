const translations = {
  es: {
    nav_projects: "Proyectos",
    nav_skills: "Stack",
    nav_experience: "Experiencia",
    nav_certs: "Certificaciones",
    nav_contact: "Contacto",
    hero_badge: "Disponible para trabajo remoto · GMT-4",
    hero_subtitle: "Automatización de Procesos (n8n & IA) · Implementación Odoo ERP · Python",
    hero_desc: "Profesional de ingeniería y tecnología enfocado en automatizaciones con n8n, Agentes de IA (WhatsApp, RAG, MCP), Odoo ERP y Python. Conecto herramientas empresariales y elimino tareas repetitivas mediante flujos confiables y escalables.",
    hero_cta_projects: "Ver Proyectos",
    hero_cta_cv_es: "Descargar CV (ES)",
    hero_cta_cv_en: "Download CV (EN)",
    projects_title: "Proyectos Destacados",
    projects_sub: "Arquitecturas reales de automatización, IA aplicada y ERP.",
    p1_title: "Agente IA Multimodal para WhatsApp",
    p1_desc: "Bot conversacional para Meta Cloud API y Evolution API capaz de procesar texto, audio e imágenes. Usa Redis para agrupar mensajes consecutivos (debouncing) y memoria de contexto.",
    p2_title: "Asistente de Oficina con MCP",
    p2_desc: "Arquitectura cliente-servidor basada en Model Context Protocol (MCP) conectando Gmail, Google Calendar, Google Sheets y scraping de noticias como herramientas autónomas para IA.",
    p3_title: "Sistema RAG Avanzado Documental",
    p3_desc: "Pipeline de ingesta y consulta sobre documentos PDF extensos usando embeddings de OpenAI, base vectorial en Supabase, Cohere Reranker y memoria persistente en PostgreSQL.",
    p4_title: "Automatización de Facturas PDF y CVs",
    p4_desc: "Extracción automática de datos estructurados desde facturas PDF hacia Google Sheets y pipeline de filtrado inteligente de currículums mediante parsers LLM.",
    p5_title: "Agentes de Mercado y Telegram Bot",
    p5_desc: "Agente analista conectado a APIs financieras en tiempo real e historial de datos, junto a un bot de Telegram con memoria PostgreSQL y herramientas externas.",
    p6_title: "Puente Odoo CRM + n8n & IA",
    p6_desc: "Pipeline comercial de punta a punta: califica leads con IA (prioridad, monto y resumen), deduplica contactos en Odoo (res.partner), crea oportunidades en crm.lead y envía alertas por Telegram.",
    view_repo: "Ver flujo en GitHub →",
    skills_title: "Stack Tecnológico",
    s1_title: "Automatización e IA",
    s2_title: "ERP y Negocio",
    s3_title: "Desarrollo y Sistemas",
    exp_title: "Experiencia Previa (Sistemas y Operaciones)",
    e1_title: "Operador de Procesos y Control en Tiempo Real",
    e1_desc: "Monitoreo continuo mediante sistemas HMI/SCADA de telemetría en tiempo real, análisis de métricas, gestión de alarmas e incidentes críticos bajo SLAs estrictos.",
    e2_title: "Encargado de Almacén, Compras e Inventarios",
    e2_desc: "Control de stock mínimo, catalogación, despacho y reposición de insumos críticos (base práctica directa para implementación de Odoo Inventario y Compras).",
    certs_title: "Educación y Certificaciones",
    verify_cert: "Verificar certificado →",
    contact_title: "¿Trabajamos juntos?",
    contact_desc: "Disponible para posiciones remotas a tiempo completo, medio tiempo o proyectos freelance de automatización con n8n, Agentes IA, Python y Odoo."
  },
  en: {
    nav_projects: "Projects",
    nav_skills: "Stack",
    nav_experience: "Experience",
    nav_certs: "Certifications",
    nav_contact: "Contact",
    hero_badge: "Available for remote work · GMT-4",
    hero_subtitle: "Workflow Automation (n8n & AI) · Odoo ERP Implementation · Python",
    hero_desc: "Engineering and technology professional focused on n8n workflow automation, AI Agents (WhatsApp, RAG, MCP), Odoo ERP, and Python. I connect business tools and eliminate repetitive work through reliable, scalable pipelines.",
    hero_cta_projects: "View Projects",
    hero_cta_cv_es: "Descargar CV (ES)",
    hero_cta_cv_en: "Download CV (EN)",
    projects_title: "Featured Projects",
    projects_sub: "Production-ready automation architectures, applied AI, and ERP solutions.",
    p1_title: "Multimodal WhatsApp AI Agent",
    p1_desc: "Conversational bot for Meta Cloud API & Evolution API supporting text, voice notes, and images. Uses Redis message debouncing and window memory.",
    p2_title: "MCP-Powered Office Assistant",
    p2_desc: "Client-server architecture built with Model Context Protocol (MCP), exposing Gmail, Google Calendar, Google Sheets, and news scraping as autonomous AI tools.",
    p3_title: "Advanced RAG Knowledge System",
    p3_desc: "Document ingestion and Q&A pipeline over large PDFs using OpenAI embeddings, Supabase vector database, Cohere Reranker, and PostgreSQL persistent memory.",
    p4_title: "PDF Invoice OCR & AI Resume Screener",
    p4_desc: "Automated structured data extraction from PDF invoices into Google Sheets and intelligent resume parsing via LLM structured output.",
    p5_title: "Market Analyst & Telegram AI Bot",
    p5_desc: "AI analyst integrated with live & historical crypto APIs alongside a Telegram bot backed by PostgreSQL chat memory and external tools.",
    p6_title: "Odoo CRM + n8n AI Lead Bridge",
    p6_desc: "End-to-end commercial pipeline: qualifies leads with AI (priority, revenue & summary), deduplicates Odoo contacts (res.partner), creates crm.lead opportunities, and sends Telegram alerts.",
    view_repo: "View on GitHub →",
    skills_title: "Tech Stack",
    s1_title: "Automation & AI",
    s2_title: "ERP & Operations",
    s3_title: "Development & Systems",
    exp_title: "Prior Experience (Systems & Operations)",
    e1_title: "Process & Real-Time Control Operator",
    e1_desc: "Continuous monitoring via HMI/SCADA telemetry systems, KPI trend analysis, alarm handling, and incident resolution under strict SLAs.",
    e2_title: "Warehouse, Purchasing & Inventory Supervisor",
    e2_desc: "Minimum stock control, cataloguing, dispatch, and supply replenishment (practical foundation for Odoo Inventory & Purchasing).",
    certs_title: "Education & Certifications",
    verify_cert: "Verify certificate →",
    contact_title: "Let's work together",
    contact_desc: "Available for full-time, part-time, or freelance remote roles in n8n automation, AI agents, Python scripting, and Odoo ERP."
  }
};

let currentLang = "es";
const toggleBtn = document.getElementById("lang-toggle");

toggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  document.documentElement.lang = currentLang;
  toggleBtn.textContent = currentLang === "es" ? "EN" : "ES";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
});
