import Navbar from '../../components/public/Navbar'
import Footer from '../../components/public/Footer'
import ChatbotWidget from '../../components/public/Chatbot'


export default function Contacto() {
  return (
    <>
      <Navbar />
      <div className="pt-24 pb-12 px-6 bg-text text-white text-center page-enter">
        <h1 className="font-heading text-3xl lg:text-4xl font-extrabold tracking-tight">Contáctenos</h1>
      </div>
      <section className="py-20 px-6">
        <div className="container max-w-[900px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-5">
              <h2 className="font-heading text-2xl font-extrabold mb-6">Información de Contacto</h2>
              {[
                { icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z', title: 'Dirección', text: 'La Uruca, San José, Costa Rica' },
                { icon: 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z', title: 'Teléfono', text: '+506 2440-1818' },
                { icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z', title: 'Correo Electrónico', text: 'info@construacr.com' },
                { icon: 'M12 8v4l3 3', title: 'Horario', text: 'Lunes a Viernes: 7:00 AM - 5:00 PM' },
              ].map(item => (
                <div key={item.title} className="flex gap-3.5 items-start">
                  <div className="w-11 h-11 bg-primary-light rounded flex items-center justify-center text-primary flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={item.icon} /></svg>
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-bold mb-0.5">{item.title}</h4>
                    <p className="text-text-muted text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={e => { e.preventDefault(); alert('Mensaje enviado correctamente.'); e.target.reset() }} className="p-6 border border-border rounded-lg">
              <h3 className="font-heading text-lg font-bold mb-4">Envíenos un mensaje</h3>
              <div className="form-group">
                <label>Nombre Completo</label>
                <input type="text" required placeholder="Su nombre" />
              </div>
              <div className="form-group">
                <label>Correo Electrónico</label>
                <input type="email" required placeholder="correo@ejemplo.com" />
              </div>
              <div className="form-group">
                <label>Asunto</label>
                <select required>
                  <option value="">Seleccione un asunto</option>
                  <option value="cotizacion">Solicitar Cotización</option>
                  <option value="proyecto">Información de Proyecto</option>
                  <option value="general">Consulta General</option>
                </select>
              </div>
              <div className="form-group">
                <label>Mensaje</label>
                <textarea required placeholder="Escriba su mensaje aquí..." />
              </div>
              <button type="submit" className="btn btn-primary w-full">Enviar Mensaje</button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
      <ChatbotWidget portal="public" />
    </>
  )
}
