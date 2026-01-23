import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample data for Kazakh universities
const universities = [
  {
    id: 1,
    name: 'Казахский Национальный Университет имени аль-Фараби',
    city: 'Алматы',
    tuition_fee: 1500000, // in KZT per year
    graduate_salary: 250000, // monthly in KZT
    employment_rate: 95,
    description: 'Ведущий университет Казахстана с широким спектром программ в технических и гуманитарных науках.'
  },
  {
    id: 2,
    name: 'Казахский Национальный Технический Университет',
    city: 'Алматы',
    tuition_fee: 1200000,
    graduate_salary: 300000,
    employment_rate: 92,
    description: 'Специализируется на инженерии, IT и нефтегазовой отрасли.'
  },
  {
    id: 3,
    name: 'Евразийский Национальный Университет',
    city: 'Астана',
    tuition_fee: 1000000,
    graduate_salary: 220000,
    employment_rate: 88,
    description: 'Фокус на экономике, юриспруденции и международных отношениях.'
  },
  {
    id: 4,
    name: 'Казахский Национальный Медицинский Университет',
    city: 'Алматы',
    tuition_fee: 1800000,
    graduate_salary: 280000,
    employment_rate: 97,
    description: 'Лучший вуз для медицинского образования в Казахстане.'
  },
  {
    id: 5,
    name: 'КазНУ имени Абая',
    city: 'Алматы',
    tuition_fee: 900000,
    graduate_salary: 200000,
    employment_rate: 85,
    description: 'Педагогика, филология и история.'
  },
  {
    id: 6,
    name: 'Международный Университет Информационных Технологий',
    city: 'Алматы',
    tuition_fee: 1400000,
    graduate_salary: 350000,
    employment_rate: 94,
    description: 'IT, компьютерные науки и кибербезопасность.'
  },
  {
    id: 7,
    name: 'Университет имени Сатпаева',
    city: 'Алматы',
    tuition_fee: 1300000,
    graduate_salary: 320000,
    employment_rate: 91,
    description: 'Горное дело, металлургия и технические науки.'
  },
  {
    id: 8,
    name: 'Казахстанско-Британский Технический Университет',
    city: 'Алматы',
    tuition_fee: 1600000,
    graduate_salary: 340000,
    employment_rate: 93,
    description: 'Совместный вуз с Великобританией, фокус на инженерии и технологиях.'
  },
  {
    id: 9,
    name: 'Астанинский IT Университет',
    city: 'Астана',
    tuition_fee: 1500000,
    graduate_salary: 360000,
    employment_rate: 96,
    description: 'Инновационный IT-университет с современными программами.'
  },
  {
    id: 10,
    name: 'Казахский Государственный Женский Педагогический Университет',
    city: 'Алматы',
    tuition_fee: 800000,
    graduate_salary: 180000,
    employment_rate: 85,
    description: 'Специализируется на педагогическом образовании и гуманитарных науках.'
  },
  {
    id: 11,
    name: 'КазНУ имени аль-Фараби - Высшая Школа Экономики',
    city: 'Алматы',
    tuition_fee: 2000000,
    graduate_salary: 350000,
    employment_rate: 94,
    description: 'Элитная бизнес-школа с MBA и executive программами.'
  },
  {
    id: 12,
    name: 'Международный Университет Информационных Технологий',
    city: 'Алматы',
    tuition_fee: 1400000,
    graduate_salary: 320000,
    employment_rate: 91,
    description: 'Фокус на IT, кибербезопасности и цифровых технологиях.'
  },
  {
    id: 13,
    name: 'Казахстанско-Британский Технический Университет',
    city: 'Алматы',
    tuition_fee: 1600000,
    graduate_salary: 310000,
    employment_rate: 89,
    description: 'Совместный вуз с британскими стандартами образования.'
  },
  {
    id: 14,
    name: 'Университет Нархоз',
    city: 'Алматы',
    tuition_fee: 1900000,
    graduate_salary: 330000,
    employment_rate: 92,
    description: 'Ведущий экономический вуз с международными аккредитациями.'
  },
  {
    id: 15,
    name: 'Казахский Агротехнический Университет',
    city: 'Астана',
    tuition_fee: 900000,
    graduate_salary: 200000,
    employment_rate: 82,
    description: 'Специализация на сельском хозяйстве и пищевой промышленности.'
  },
  {
    id: 16,
    name: 'Казахская Национальная Консерватория',
    city: 'Астана',
    tuition_fee: 1200000,
    graduate_salary: 190000,
    employment_rate: 78,
    description: 'Музыкальное и художественное образование высшего уровня.'
  },
  {
    id: 17,
    name: 'Академия Искусств имени Т. Жургенова',
    city: 'Алматы',
    tuition_fee: 1100000,
    graduate_salary: 210000,
    employment_rate: 80,
    description: 'Театральное, кино и изобразительное искусство.'
  },
  {
    id: 18,
    name: 'Военный Институт Сухопутных Войск',
    city: 'Алматы',
    tuition_fee: 0,
    graduate_salary: 250000,
    employment_rate: 100,
    description: 'Военное образование с гарантированным трудоустройством.'
  },
  {
    id: 19,
    name: 'Академия Гражданской Авиации',
    city: 'Астана',
    tuition_fee: 1700000,
    graduate_salary: 400000,
    employment_rate: 95,
    description: 'Подготовка пилотов и авиационных специалистов.'
  },
  {
    id: 20,
    name: 'Казахский Университет Технологий и Бизнеса',
    city: 'Астана',
    tuition_fee: 1000000,
    graduate_salary: 240000,
    employment_rate: 86,
    description: 'Технологии, бизнес и предпринимательство.'
  },
  {
    id: 21,
    name: 'Медицинский Университет Астана',
    city: 'Астана',
    tuition_fee: 1600000,
    graduate_salary: 290000,
    employment_rate: 96,
    description: 'Современное медицинское образование в столице.'
  },
  {
    id: 22,
    name: 'Университет КИМЭП',
    city: 'Алматы',
    tuition_fee: 2500000,
    graduate_salary: 380000,
    employment_rate: 93,
    description: 'Международный вуз с американскими стандартами.'
  },
  {
    id: 23,
    name: 'Казахский Инновационный Университет',
    city: 'Семей',
    tuition_fee: 700000,
    graduate_salary: 160000,
    employment_rate: 75,
    description: 'Инновационные технологии и предпринимательство.'
  },
  {
    id: 24,
    name: 'Западно-Казахстанский Аграрно-Технический Университет',
    city: 'Уральск',
    tuition_fee: 600000,
    graduate_salary: 170000,
    employment_rate: 77,
    description: 'Аграрные и технические специальности.'
  },
  {
    id: 25,
    name: 'Восточно-Казахстанский Государственный Университет',
    city: 'Усть-Каменогорск',
    tuition_fee: 750000,
    graduate_salary: 185000,
    employment_rate: 79,
    description: 'Комплексный университет с техническими и гуманитарными факультетами.'
  }
];

// Sample data for professions
const professions = [
  {
    id: 1,
    name: 'Программист',
    category: 'IT',
    avg_salary: 350000,
    demand: 'Высокий',
    description: 'Разработка программного обеспечения'
  },
  {
    id: 2,
    name: 'Врач',
    category: 'Медицина',
    avg_salary: 280000,
    demand: 'Высокий',
    description: 'Медицинская практика и лечение'
  },
  {
    id: 3,
    name: 'Инженер-нефтяник',
    category: 'Техника',
    avg_salary: 400000,
    demand: 'Средний',
    description: 'Разработка нефтегазовых месторождений'
  },
  {
    id: 4,
    name: 'Экономист',
    category: 'Экономика',
    avg_salary: 250000,
    demand: 'Средний',
    description: 'Финансовый анализ и планирование'
  },
  {
    id: 5,
    name: 'Юрист',
    category: 'Право',
    avg_salary: 220000,
    demand: 'Высокий',
    description: 'Правовое консультирование'
  },
  {
    id: 6,
    name: 'Учитель',
    category: 'Педагогика',
    avg_salary: 180000,
    demand: 'Средний',
    description: 'Образование и воспитание'
  },
  {
    id: 7,
    name: 'Архитектор',
    category: 'Искусство',
    avg_salary: 230000,
    demand: 'Низкий',
    description: 'Проектирование зданий'
  },
  {
    id: 8,
    name: 'Пилот',
    category: 'Авиация',
    avg_salary: 500000,
    demand: 'Высокий',
    description: 'Управление воздушными судами'
  }
];

// API endpoint
app.get('/api/universities', (req, res) => {
  res.json(universities);
});

app.get('/api/professions', (req, res) => {
  res.json(professions);
});

app.get('/api/universities/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const university = universities.find(u => u.id === id);
  if (university) {
    res.json(university);
  } else {
    res.status(404).json({ error: 'University not found' });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'EduVector 2026 API Server is running', 
    endpoints: ['/api/universities', '/api/professions', '/api/universities/:id'] 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});