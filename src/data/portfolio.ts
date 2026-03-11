import { Project, Skill, SocialLink, PersonalInfo } from '@/types/portfolio';
import { url } from 'inspector';

// ============================================
// PERSONAL INFO - Edit your information here
// ============================================
export const personalInfo: PersonalInfo = {
  name: 'Yan Guilherme',
  role: 'Desenvolvedor Full Stack',
  bio: 'Desenvolvedor Full Stack focado em aplicações web modernas com Node.js, JavaScript, TypeScript, HTML, CSS, React, Git, GitHub e APIs REST.',
  email: 'yan.martins1410@gmail.com',
  location: 'Fortaleza - CE, Brasil',
  avatar: '/yan.jpg',
  resumeUrl: '#',
};

// ============================================
// SKILLS - Add or modify your skills
// ============================================
export const skills: Skill[] = [
  { name: 'JavaScript', icon: '🟨', category: 'frontend' },
  { name: 'TypeScript', icon: '🔷', category: 'frontend' },
  { name: 'HTML', icon: '🌐', category: 'frontend' },
  { name: 'CSS', icon: '🎨', category: 'frontend' },
  { name: 'React', icon: '⚛️', category: 'frontend' },
  { name: 'Node.js', icon: '🟢', category: 'backend' },
  { name: 'APIs REST', icon: '🔗', category: 'backend' },
  { name: 'Git', icon: '🔧', category: 'tools' },
  { name: 'GitHub', icon: '🐙', category: 'tools' },
];

// ============================================
// SOCIAL LINKS - Add your social profiles
// ============================================
export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/YanGuilhermeDev', icon: 'github' },
];

// ============================================
// PROJECTS - Add your projects here
// ============================================
export const projects: Project[] = [
  {
    id: '1',
    title: 'Landing Page - Millionspay',
    description:
      'Landing page para a Millionspay, gateway de pagamentos inteligente focado em taxas competitivas, alta disponibilidade e segurança anti-fraude.',
    image: 'https://i.imgur.com/ZuSjexA.gif',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
    demoUrl: 'https://www.sejamillionspay.com/',
    githubUrl: 'https://github.com/YanGuilhermeDev',
    featured: true,
  },
  {
    id: '2',
    title: 'Landing Page - Millionspay Maquininha',
    description:
      'Landing page focada na maquininha de cartão da Millionspay, destacando benefícios, taxas e diferenciais para lojistas e empreendedores.',
    image: 'https://i.imgur.com/WXA3FDf.gif',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
    demoUrl: 'https://www.millionspaymaquininha.com/',
    githubUrl: 'https://github.com/YanGuilhermeDev',
    featured: true,
  },
  {
    id: '3',
    title: 'Landing Page - BurgerHouse',
    description:
      'Página de apresentação para hamburgueria, com foco em experiência visual, apresentação do cardápio e destaque para o delivery.',
    image: 'https://i.imgur.com/O4eQrkM.gif',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
    demoUrl: 'https://yanguilhermedev.github.io/BurgerHouse/',
    githubUrl: 'https://github.com/YanGuilhermeDev/BurgerHouse',
    featured: false,
  },
  {
    id: '4',
    title: 'Dashboard - FashionHub',
    description:
      'Dashboard administrativo para loja de roupas, com visão de vendas, produtos cadastrados, histórico e formulários para registrar novas vendas.',
    image: 'https://i.imgur.com/p8ypvJo.gif',
    technologies: ['React', 'TypeScript', 'CSS'],
    category: 'frontend',
    demoUrl: 'https://dashboard-fashion.vercel.app/',
    githubUrl: 'https://github.com/YanGuilhermeDev',
    featured: false,
  },
  {
    id: '5',
    title: 'Section Home - Vollax Trading',
    description:
      'Seção hero para corretora de investimentos, destacando benefícios da plataforma, bônus de boas-vindas e foco em operação simplificada.',
    image: 'https://i.imgur.com/x8JDlWT.gif',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
    demoUrl: 'https://yanguilhermedev.github.io/vollax-trading-page/',
    githubUrl: 'https://github.com/YanGuilhermeDev/vollax-trading-page',
    featured: false,
  },
  {
    id: '6',
    title: 'Millions Pay - Integração de Gateway',
    description:
      'Integração de API de gateway de pagamentos Millions Pay, desenvolvida em Java com arquitetura modular em parceria com um desenvolvedor sênior do Mercado Livre.',
    image: 'https://i.pinimg.com/originals/9a/ba/e1/9abae1a4d0ea8d4ae2c7288eecf80fe2.gif',
    technologies: ['Java', 'APIs REST', 'Spring Boot'],
    category: 'backend',
    demoUrl: '#',
    githubUrl: 'https://github.com/YanGuilhermeDev/payment-millions',
    featured: false,
  },
];

// ============================================
// NAVIGATION LINKS
// ============================================
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Sobre' },
  { id: 'projects', label: 'Projetos' },
  { id: 'contact', label: 'Contato' },
];
