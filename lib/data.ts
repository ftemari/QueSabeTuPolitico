export interface AcademicAchievement {
  id: string
  type: 'secondary' | 'university' | 'masters' | 'phd' | 'paper' | 'talk' | 'course'
  title: string
  institution: string
  year: number
  verified: boolean
  description?: string
}

export interface Politician {
  id: string
  name: string
  position: string
  province: string
  party: string
  image?: string
  bio: string
  achievements: AcademicAchievement[]
}

export interface Province {
  id: string
  name: string
  slug: string
}

export const provinces: Province[] = [
  { id: '1', name: 'Buenos Aires', slug: 'buenos-aires' },
  { id: '2', name: 'Catamarca', slug: 'catamarca' },
  { id: '3', name: 'Chaco', slug: 'chaco' },
  { id: '4', name: 'Chubut', slug: 'chubut' },
  { id: '5', name: 'Ciudad Autónoma de Buenos Aires', slug: 'caba' },
  { id: '6', name: 'Córdoba', slug: 'cordoba' },
  { id: '7', name: 'Corrientes', slug: 'corrientes' },
  { id: '8', name: 'Entre Ríos', slug: 'entre-rios' },
  { id: '9', name: 'Formosa', slug: 'formosa' },
  { id: '10', name: 'Jujuy', slug: 'jujuy' },
  { id: '11', name: 'La Pampa', slug: 'la-pampa' },
  { id: '12', name: 'La Rioja', slug: 'la-rioja' },
  { id: '13', name: 'Mendoza', slug: 'mendoza' },
  { id: '14', name: 'Misiones', slug: 'misiones' },
  { id: '15', name: 'Neuquén', slug: 'neuquen' },
  { id: '16', name: 'Río Negro', slug: 'rio-negro' },
  { id: '17', name: 'Salta', slug: 'salta' },
  { id: '18', name: 'San Juan', slug: 'san-juan' },
  { id: '19', name: 'San Luis', slug: 'san-luis' },
  { id: '20', name: 'Santa Cruz', slug: 'santa-cruz' },
  { id: '21', name: 'Santa Fe', slug: 'santa-fe' },
  { id: '22', name: 'Santiago del Estero', slug: 'santiago-del-estero' },
  { id: '23', name: 'Tierra del Fuego', slug: 'tierra-del-fuego' },
  { id: '24', name: 'Tucumán', slug: 'tucuman' },
]

export const politicians: Politician[] = [
  {
    id: '1',
    name: 'María González',
    position: 'Gobernadora',
    province: 'Buenos Aires',
    party: 'Partido Ejemplo',
    bio: 'Gobernadora de la provincia de Buenos Aires desde 2020.',
    achievements: [
      {
        id: 'a1',
        type: 'secondary',
        title: 'Bachiller en Ciencias Sociales',
        institution: 'Colegio Nacional de Buenos Aires',
        year: 1995,
        verified: true,
      },
      {
        id: 'a2',
        type: 'university',
        title: 'Licenciatura en Ciencias Políticas',
        institution: 'Universidad de Buenos Aires (UBA)',
        year: 2000,
        verified: true,
        description: 'Especialización en Política Internacional',
      },
      {
        id: 'a3',
        type: 'masters',
        title: 'Maestría en Administración Pública',
        institution: 'Universidad Torcuato Di Tella',
        year: 2005,
        verified: true,
      },
      {
        id: 'a4',
        type: 'paper',
        title: 'Políticas Públicas en Argentina: Un Análisis del Siglo XXI',
        institution: 'Revista de Ciencias Políticas',
        year: 2010,
        verified: true,
      },
    ],
  },
  {
    id: '2',
    name: 'Juan Pérez',
    position: 'Intendente',
    province: 'Buenos Aires',
    party: 'Otro Partido',
    bio: 'Intendente de La Plata desde 2019.',
    achievements: [
      {
        id: 'b1',
        type: 'secondary',
        title: 'Bachiller',
        institution: 'Escuela Técnica 1',
        year: 1998,
        verified: true,
      },
      {
        id: 'b2',
        type: 'university',
        title: 'Ingeniería Civil',
        institution: 'Universidad Nacional de La Plata (UNLP)',
        year: 2004,
        verified: true,
      },
      {
        id: 'b3',
        type: 'talk',
        title: 'Infraestructura Urbana Sostenible',
        institution: 'Congreso Nacional de Ingeniería',
        year: 2015,
        verified: false,
      },
    ],
  },
  {
    id: '3',
    name: 'Ana Martínez',
    position: 'Senadora Provincial',
    province: 'Córdoba',
    party: 'Movimiento Federal',
    bio: 'Senadora provincial por Córdoba desde 2017.',
    achievements: [
      {
        id: 'c1',
        type: 'secondary',
        title: 'Bachiller en Humanidades',
        institution: 'Colegio Monserrat',
        year: 2000,
        verified: true,
      },
      {
        id: 'c2',
        type: 'university',
        title: 'Abogacía',
        institution: 'Universidad Nacional de Córdoba (UNC)',
        year: 2006,
        verified: true,
      },
      {
        id: 'c3',
        type: 'phd',
        title: 'Doctorado en Derecho Constitucional',
        institution: 'Universidad Nacional de Córdoba (UNC)',
        year: 2012,
        verified: true,
      },
      {
        id: 'c4',
        type: 'paper',
        title: 'El Federalismo en la Constitución Argentina',
        institution: 'Academia Nacional de Derecho',
        year: 2014,
        verified: true,
      },
    ],
  },
  {
    id: '4',
    name: 'Carlos Rodríguez',
    position: 'Diputado Nacional',
    province: 'Santa Fe',
    party: 'Frente Progresista',
    bio: 'Diputado nacional por Santa Fe desde 2021.',
    achievements: [
      {
        id: 'd1',
        type: 'secondary',
        title: 'Bachiller',
        institution: 'Escuela Normal Superior',
        year: 2002,
        verified: true,
      },
      {
        id: 'd2',
        type: 'university',
        title: 'Licenciatura en Economía',
        institution: 'Universidad Nacional de Rosario (UNR)',
        year: 2007,
        verified: true,
      },
      {
        id: 'd3',
        type: 'masters',
        title: 'MBA - Master en Administración de Empresas',
        institution: 'IAE Business School',
        year: 2012,
        verified: false,
      },
    ],
  },
  {
    id: '5',
    name: 'Laura Fernández',
    position: 'Ministra de Educación',
    province: 'Ciudad Autónoma de Buenos Aires',
    party: 'Coalición Cívica',
    bio: 'Ministra de Educación de CABA desde 2022.',
    achievements: [
      {
        id: 'e1',
        type: 'secondary',
        title: 'Bachiller en Ciencias Naturales',
        institution: 'Colegio Nacional Buenos Aires',
        year: 1997,
        verified: true,
      },
      {
        id: 'e2',
        type: 'university',
        title: 'Profesorado en Historia',
        institution: 'Universidad de Buenos Aires (UBA)',
        year: 2002,
        verified: true,
      },
      {
        id: 'e3',
        type: 'masters',
        title: 'Maestría en Educación',
        institution: 'Universidad de San Andrés',
        year: 2008,
        verified: true,
      },
      {
        id: 'e4',
        type: 'talk',
        title: 'Innovación Educativa en el Siglo XXI',
        institution: 'TEDx Buenos Aires',
        year: 2019,
        verified: true,
      },
      {
        id: 'e5',
        type: 'course',
        title: 'Liderazgo Educativo',
        institution: 'Harvard Graduate School of Education',
        year: 2020,
        verified: true,
      },
    ],
  },
]

export function getPoliticiansByProvince(provinceSlug: string): Politician[] {
  const province = provinces.find(p => p.slug === provinceSlug)
  if (!province) return []
  return politicians.filter(p => p.province === province.name)
}

export function getPoliticianById(id: string): Politician | undefined {
  return politicians.find(p => p.id === id)
}

export function getAchievementTypeName(type: AcademicAchievement['type']): string {
  const names = {
    secondary: 'Secundario',
    university: 'Universidad',
    masters: 'Maestría',
    phd: 'Doctorado',
    paper: 'Publicación Académica',
    talk: 'Charla/Conferencia',
    course: 'Curso/Certificación',
  }
  return names[type]
}
