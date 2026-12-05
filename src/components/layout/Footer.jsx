import { personalData } from '../../data/personalData';

const Footer = () => (
  <footer className="border-t border-line px-4 py-8 max-sm:pr-12 sm:px-6 lg:px-8">
    <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} {personalData.name}</p>
      <p className="font-pixel text-sm">React · Vite · Tailwind CSS</p>
    </div>
  </footer>
);

export default Footer;
