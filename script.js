
const translations = {
  es: {
    skip:"Saltar al contenido",nav_about:"El congreso",nav_topics:"Temáticas",nav_committees:"Comités",nav_participate:"Participar",nav_info:"Información",
    hero_eyebrow:"ENCUENTRO CIENTÍFICO · 2027",hero_subtitle:"Encuentro de Física de la Materia Condensada y Física de Sólidos",location:"San Martín, Buenos Aires, Argentina",date:"Diciembre de 2027",cta_participate:"Cómo participar",cta_more:"Conocer el encuentro",
    organized_by:"ORGANIZAN",logo_note:"Espacios reservados para los logotipos oficiales",
    about_kicker:"EL ENCUENTRO",about_title:"Un espacio para compartir<br>ideas y resultados.",about_text:"FCM VIII + SÓLIDOS XI reunirá a investigadoras, investigadores, docentes y estudiantes que trabajan en distintas áreas de la física de la materia condensada y la física de sólidos. El encuentro busca promover el intercambio científico, la discusión de nuevas ideas y la colaboración entre grupos de investigación.",about_placeholder:"Próximamente se publicará más información sobre los objetivos, el formato y las actividades del encuentro.",
    topics_kicker:"ÁREAS DE INTERÉS",topics_title:"Temáticas",topics_intro:"Algunas de las áreas que podrán formar parte del programa científico.",
    topic1:"Magnetismo, espintrónica y magnónica",
    topic1_desc:"",
    topic2:"Ferroelectricidad, multiferroicidad y fenómenos de interfaz en materiales de baja dimensionalidad",
    topic2_desc:"",
    topic3:"Fases topológicas de la materia, superconductividad, tecnologías y otros fenómenos cuánticos emergentes",
    topic3_desc:"",
    topic4:"Materiales funcionales para aplicaciones electrónicas, fotónicas y de sensado",
    topic4_desc:"",
    topic5:"Materiales para energía y medio ambiente",
    topic5_desc:"",
    topic6:"Aprendizaje automático e inteligencia artificial en materia condensada",
    topic6_desc:"",
    topics_note:"Listado preliminar, sujeto a revisión por el comité organizador.",
    committees_kicker:"ORGANIZACIÓN",
committees_title: "Comités",
scientific_committee: "Comité Científico",
organizing_committee: "Comité Organizador",
    nav_committees: "Comités",
    participate_kicker:"PARTICIPACIÓN",participate_title:"Formá parte del encuentro.",participate_text:"La información sobre inscripción, presentación de trabajos y fechas relevantes se anunciará próximamente.",registration_title:"Inscripción",registration_text:"Próximamente: modalidades, aranceles e instrucciones de inscripción.",abstract_title:"Envío de resúmenes",abstract_text:"Próximamente: pautas para preparar y enviar contribuciones.",coming_soon:"PRÓXIMAMENTE",
    info_kicker:"PLANIFICÁ TU PARTICIPACIÓN",info_title:"Información del encuentro",info_date_label:"FECHA",info_date:"Diciembre de 2027",info_date_desc:"Las fechas exactas se anunciarán próximamente.",info_venue_label:"SEDE",info_venue_desc:"Provincia de Buenos Aires, Argentina. Próximamente se brindarán detalles de la sede.",info_program_label:"PROGRAMA",info_program:"En preparación",info_program_desc:"El programa científico estará disponible más adelante.",info_contact_label:"CONTACTO",info_contact:"Comité organizador",info_contact_desc:"Los datos de contacto se publicarán próximamente.",
    footer_desc:"Encuentro de Física de la Materia Condensada y Física de Sólidos",back_top:"Volver arriba ↑",footer_location:"San Martín, Buenos Aires, Argentina"
  },

  en: {
skip:"Skip to content",nav_about:"About",nav_topics:"Topics",nav_committees:"Committees",nav_participate:"Participation",nav_info:"Information",
    hero_eyebrow:"SCIENTIFIC MEETING · 2027",hero_subtitle:"Meeting on Condensed Matter Physics and Solid State Physics",location:"San Martín, Buenos Aires, Argentina",date:"December 2027",cta_participate:"How to participate",cta_more:"About the meeting",
    organized_by:"ORGANIZED BY",logo_note:"Placeholders for the official institutional logos",
    about_kicker:"THE MEETING",about_title:"A place to share<br>ideas and results.",about_text:"FCM VIII + SÓLIDOS XI will bring together researchers, faculty members, and students working in different areas of condensed matter physics and solid state physics. The meeting aims to foster scientific exchange, discussion of new ideas, and collaboration among research groups.",about_placeholder:"Further information about the meeting's goals, format, and activities will be announced soon.",
    topics_kicker:"AREAS OF INTEREST",topics_title:"Topics",topics_intro:"Some of the areas that may be included in the scientific program.",
    topic1:"Magnetism, spintronics and magnonics",
    topic1_desc:"",
    topic2:"Ferroelectricity, multiferroicity and interfacial phenomena in low-dimensional materials",
    topic2_desc:"",
    topic3:"Topological phases of matter, superconductivity, quantum technologies and other emerging quantum phenomena",
    topic3_desc:"",
    topic4:"Functional materials for electronic, photonic and sensing applications",
    topic4_desc:"",
    topic5:"Materials for energy and the environment",
    topic5_desc:"",
    topic6:"Machine learning and artificial intelligence in condensed matter physics",
    topic6_desc:"",
    topics_note:"Preliminary list, subject to review by the organizing committee.",
    committees_kicker:"ORGANIZATION",
committees_title: "Committees",
    nav_committees: "Committees",
scientific_committee: "Scientific Committee",
organizing_committee: "Organizing Committee",
    participate_kicker:"PARTICIPATION",participate_title:"Be part of the meeting.",participate_text:"Information about registration, abstract submission, and important dates will be announced soon.",registration_title:"Registration",registration_text:"Coming soon: registration options, fees, and instructions.",abstract_title:"Abstract submission",abstract_text:"Coming soon: guidelines for preparing and submitting contributions.",coming_soon:"COMING SOON",
    info_kicker:"PLAN YOUR PARTICIPATION",info_title:"Meeting information",info_date_label:"DATE",info_date:"December 2027",info_date_desc:"Exact dates will be announced soon.",info_venue_label:"VENUE",info_venue_desc:"Buenos Aires Province, Argentina. Venue details will be provided soon.",info_program_label:"PROGRAM",info_program:"In preparation",info_program_desc:"The scientific program will be available at a later date.",info_contact_label:"CONTACT",info_contact:"Organizing committee",info_contact_desc:"Contact details will be published soon.",
    footer_desc:"Meeting on Condensed Matter Physics and Solid State Physics",back_top:"Back to top ↑",footer_location:"San Martín, Buenos Aires, Argentina"
  }
};

function setLanguage(lang){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.getAttribute("data-i18n");
    if(translations[lang][key]!==undefined) el.innerHTML=translations[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach(btn=>{
    const active=btn.dataset.lang===lang;
    btn.classList.toggle("active",active);
    btn.setAttribute("aria-pressed",String(active));
  });
  document.title=lang==="es"?"FCM VIII + SÓLIDOS XI | Diciembre 2027":"FCM VIII + SÓLIDOS XI | December 2027";
  localStorage.setItem("fcm-language",lang);
}

document.querySelectorAll(".lang-btn").forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));

const saved=localStorage.getItem("fcm-language");
if(saved && translations[saved]) setLanguage(saved);

const menuToggle=document.querySelector(".menu-toggle");
const mobileNav=document.querySelector(".mobile-nav");

menuToggle.addEventListener("click",()=>{
  const open=mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.textContent=open?"×":"☰";
});

mobileNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mobileNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.textContent="☰";
}));
