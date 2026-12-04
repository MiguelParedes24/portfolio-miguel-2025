import { Download, Eye } from 'lucide-react';
import { personalData } from '../data/personalData';

const { cvPath: cvFile, cvFileName } = personalData;

const CV = () => {
  return (
    <section id="cv" className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-slate-900 dark:text-white">
          Curriculum Vitae
        </h2>
        
        {/* Contenedor de Botones */}
        <div className="flex justify-center gap-6 flex-wrap">
          {/* Botón Descargar */}
          <a 
            href={cvFile} 
            download={cvFileName}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full transition-all shadow-lg hover:shadow-indigo-500/30 transform hover:-translate-y-1"
          >
            <Download size={20} />
            Descargar PDF
          </a>

          {/* Botón Ver en Pantalla Completa (Útil para móviles) */}
          <a 
            href={cvFile} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 font-bold rounded-full transition-all hover:bg-slate-50 dark:hover:bg-slate-700 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            <Eye size={20} />
            Ver Online
          </a>
        </div>

      </div>
    </section>
  );
};

export default CV;