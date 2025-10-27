import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

const projects = [
  {
    id: 1,
    title: "Cat Wikipedia - FrontEnd",
    desc: "Listado y seleccion de razas(consumidos por Api Externa), manejo de estado con hooks. Experiencia de usuario intuitiva",
    tech: "React · Axios · CSS · JavaScrip · UX/UI",
    repo: "https://github.com/alexiacorach/Proyecto-Final-React",
    deploy: "https://wikicat-alexia.vercel.app/",
  },

  {
    id: 2,
    title: "Contact App - FullStack",
    desc: "Gestor de contactos con búsquedas y CRUD conectado a MySQL.",
    tech: "React · Node.js · MySQL · CSS",
    repo: "https://github.com/alexiacorach/contact-app-fullstack",
    deploy: "https://virtuous-gratitude-production-8f05.up.railway.app",
  },
  {
    id: 3,
    title: "Ecommerce Analytics Dashboard - FullStack",
    desc: "Foco en panel administrativo con métricas y visualización de ventas.",
    tech: "React · Node.js · MongoDB · Chart.js",
    repo: "https://github.com/alexiacorach/ecommerce-analytics",
    deploy: "http://54.221.97.118/",
  },
  {
    id: 4,
    title: "Package Tracking System - BackEnd",
    desc: "Sistema para gestión de envíos con roles (cliente, repartidor, admin)",
    tech: "Node.js · TypeScript · MongoDB · JWT",
    repo: "https://github.com/alexiacorach/package-traking-backend",
  },
];

function Badge({ children }) {
  return (
    <span className="inline-block text-xs px-2 py-1 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 mr-2">
      {children}
    </span>
  );
}

export default function PortfolioApp() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 leading-relaxed">
      <header className="container mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">
            AC
          </div>
          <div>
            <h1 className="text-lg font-semibold">Alexia Corach</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Fullstack Developer — soluciones web para pymes y startups
            </p>
          </div>
        </div>
        <nav className="hidden md:flex gap-4 text-sm">
          <a href="#projects" className="hover:underline">
            Proyectos
          </a>
          <a href="#services" className="hover:underline">
            Servicios
          </a>
          <a href="#contact" className="hover:underline">
            Contacto
          </a>
        </nav>
      </header>

      <main className="container mx-auto p-6">
        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Construyo soluciones web que ayudan a negocios a crecer
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Soy desarrolladora fullstack y transformo procesos manuales
              (Excel/WhatsApp) en apps web sencillas y eficientes que mejoren la
              gestión y comunicación entre empresas y clientes. Trabajo con
              React, TypeScript, Node.js y bases de datos relacionales y NoSQL.
            </p>
            <div className="flex gap-3">
              <a
                href="#projects"
                className="inline-block px-4 py-2 bg-indigo-600 text-white rounded shadow"
              >
                Ver proyectos
              </a>
              <a
                href="#contact"
                className="inline-block px-4 py-2 border border-gray-300 rounded"
              >
                Contactarme
              </a>
            </div>
            <ul className="mt-6 text-sm space-y-2">
              <li>✅ Desarrollo fullstack (React + Node)</li>
              <li>✅ Autenticación y roles (JWT)</li>
              <li>✅ Integración con bases de datos: MySQL / MongoDB</li>
              <li>
                ✅ Diseño UX/UI oriented (Experiencia de usuario facil e
                intuitiva)
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg shadow"
          >
            <h3 className="text-xl font-semibold mb-3">
              ¿Tenés un proceso manual?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Si tu negocio usa planillas o mensajes para gestionar pedidos,
              clientes o envíos, te ayudo a digitalizarlo con una app simple y
              mantenible.
            </p>
            <div className="text-sm">
              <Badge>Consultoría gratis</Badge>
              <Badge>Presupuesto en 48h</Badge>
            </div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold mb-3">Sobre mí</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Me especializo en construir productos que resuelven problemas
              reales: aplicaciones para gestionar clientes, paneles
              administrativos y APIs robustas. Me interesa la simplicidad, la
              escalabilidad y una buena experiencia de usuario.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>React</Badge>
              <Badge>JavaScript</Badge>
              <Badge>TypeScript</Badge>
              <Badge>Node.js</Badge>
              <Badge>Express</Badge>
              <Badge>MySQL</Badge>
              <Badge>MongoDB</Badge>
              <Badge>PHP</Badge>
              <Badge>JWT Auth</Badge>
              <Badge>Bootstrap</Badge>
              <Badge>Tailwind</Badge>
            </div>
          </motion.div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-8">
          <h3 className="text-2xl font-semibold mb-4">Servicios</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <ServiceCard
              title="Sistemas a medida"
              text="Apps internas para gestionar clientes, pedidos y envíos."
            />
            <ServiceCard
              title="API + Integración"
              text="APIs REST seguras con integración a base de datos y autenticación."
            />
            <ServiceCard
              title="Dashboards"
              text="Paneles con métricas y visualizaciones para tomar mejores decisiones."
            />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-8">
          <h3 className="text-2xl font-semibold mb-4">Proyectos destacados</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section> 

        

        {/* CONTACT */}
        <section id="contact" className="py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 p-6 rounded-lg shadow">
            <div>
              <h3 className="text-2xl font-semibold mb-2">Hablemos</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                ¿Tenés un proyecto o querés un presupuesto? Mandame un mail o
                llená el formulario y te respondo en 48 horas.
              </p>
              <p className="text-sm">
                📧{" "}
                <a href="mailto:alucor18@gmail.com" className="underline">
                  alucor18@gmail.com
                </a>
              </p>
              <p className="text-sm">
                💼{" "}
                <a
                  href="https://www.linkedin.com/in/alexia-corach-918212313/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  LinkedIn
                </a>
              </p>
              <p className="text-sm">
                💻{" "}
                <a
                  href="https://github.com/alexiacorach"
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  GitHub
                </a>
              </p>
            </div>
            <ContactForm />
          </div>
        </section>

        <footer className="text-center text-sm text-gray-500 dark:text-gray-400 mt-12">
          © {new Date().getFullYear()} Alexia Corach — Fullstack Developer
        </footer>
      </main>
    </div>
  );
}

function ServiceCard({ title, text }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="p-4 border rounded-lg bg-white dark:bg-gray-800"
    >
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-gray-600 dark:text-gray-300">{text}</p>
    </motion.div>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-4 border rounded-lg bg-white dark:bg-gray-800 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <h4 className="font-semibold">{project.title}</h4>
        
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300 flex-1">
        {project.desc}
      </p>
      <div className="flex items-center justify-between mt-2">
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="text-sm underline"
        >
          Ver repo
        </a>
        <a
          href={project.deploy}
          target="_blank"
          rel="noreferrer"
          className="text-sm underline"
        >
          Deploy
        </a>
        <div className="text-xs text-gray-500">{project.tech}</div>
      </div>
    </motion.div>
  );
}

function ContactForm() {
  const form = useRef();
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_0fl074k", // reemplazá con tu Service ID de EmailJS
        "template_umk2qtm", // reemplazá con tu Template ID de EmailJS
        form.current,
        "WPXwCS-7rpVKZMsY-" // reemplazá con tu Public Key de EmailJS
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus("Mensaje enviado correctamente ✅");
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          setStatus("Error al enviar el mensaje ❌");
        }
      );
  };
  return (
    <form
      ref={form}
      onSubmit={sendEmail}
      className="p-4 bg-white dark:bg-gray-900 rounded"
    >
      <label className="block text-sm mb-2">Nombre</label>
      <input
        name="user_name"
        className="w-full p-2 mb-3 border rounded bg-transparent"
        placeholder="Tu nombre"
        required
      />

      <label className="block text-sm mb-2">Email</label>
      <input
        name="user_email"
        className="w-full p-2 mb-3 border rounded bg-transparent"
        placeholder="tu@mail.com"
        required
      />

      <label className="block text-sm mb-2">Mensaje</label>
      <textarea
        name="message"
        className="w-full p-2 mb-3 border rounded bg-transparent"
        rows="4"
        placeholder="Contame qué necesitás"
        required
      ></textarea>

      <button type="submit" className="px-4 py-2  text-black rounded">
        Enviar
      </button>
      {status && <p className="mt-2 text-sm">{status}</p>}
    </form>
  );
}
