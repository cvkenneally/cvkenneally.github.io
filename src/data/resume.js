export const siteUrl = 'https://cvkenneally.github.io'

export const resume = {
  name: 'Connor Kenneally',
  title: 'Data Scientist',
  email: 'cvkenneally97@gmail.com',
  phone: '(330) 506-9005',
  location: 'Wellington, FL',
  linkedin: 'https://www.linkedin.com/in/connor-kenneally-aa9504159',
  github: 'https://github.com/cvkenneally',

  summary:
    'Data Scientist in Wellington, Florida, with a background in data engineering and analytics. At eBay, after the Caramel acquisition, I design data warehouse pipelines and Metabase dashboards and automate reporting workflows in Python and SQL. Previously I built Airflow, Vertica, Python, and dbt pipelines as a Data Engineer at Pulselight and Level Agency, including healthcare data for Medicaid services. I hold a Bachelor of Science in Computer Science from Youngstown State University (2021).',

  work: [
    {
      company: 'eBay',
      note: 'Caramel acquisition',
      role: 'Data Scientist',
      location: 'Remote',
      start: '2024-11',
      end: null,
      period: 'Nov 2024 – Present',
      bullets: [
        'Designed and implemented the data warehouse for Caramel, later integrated into eBay\'s data environment to centralize analytics and reporting.',
        'Built Metabase dashboards and automated reports, reducing accounting workload from 40+ hours to about 2 hours monthly and improving financial visibility across teams.',
        'Delivered dealer team dashboards for task prioritization, operational oversight, and early detection of missed items.',
        'Automated recurring partner reports and internal workflows, improving data accuracy and removing manual reporting overhead.',
      ],
    },
    {
      company: 'Pulselight',
      role: 'Data Engineer',
      location: 'Remote',
      start: '2022-12',
      end: '2024-11',
      period: 'Dec 2022 – Nov 2024',
      bullets: [
        'Designed and implemented more than 50% of Pulselight\'s data pipelines with Airflow, Vertica, and Bash, supporting Medicaid and healthcare reporting.',
        'Built a custom Airflow operator that resolved longstanding cataloging technical debt and improved data handling.',
      ],
    },
    {
      company: 'Level Agency',
      role: 'Data Engineer',
      location: 'Remote',
      start: '2022-04',
      end: '2022-12',
      period: 'Apr 2022 – Dec 2022',
      bullets: [
        'Built Python and pandas ETL pipelines that ingest marketing ad performance from 64 platforms for more than 20 clients, from staging in Amazon S3 through production.',
        'Built Qlik Sense reports with clients from their business requirements, saving 20+ hours of manual work each week.',
        'Led the migration to Airflow, dbt, and Great Expectations.',
      ],
    },
    {
      company: 'Level Agency',
      role: 'Data Analyst',
      location: 'Remote',
      start: '2021-06',
      end: '2022-04',
      period: 'Jun 2021 – Apr 2022',
      bullets: [
        'Developed scripts to automate custom client reports, saving more than $20k per year.',
        'Built and maintained BI dashboards that reduced time spent on reporting decks by 30%.',
      ],
    },
    {
      company: 'Youngstown State University',
      role: 'Frontend Web Developer',
      location: 'Youngstown, OH',
      start: '2018-08',
      end: '2021-06',
      period: 'Aug 2018 – Jun 2021',
      bullets: [
        'Built and maintained webpages across university departments, including forms, informational pages, and schedules.',
      ],
    },
  ],

  education: [
    {
      school: 'Youngstown State University',
      degree: 'Bachelor of Science, Computer Science',
      year: '2021',
      location: 'Youngstown, OH',
    },
  ],

  skillGroups: [
    {
      name: 'Languages and analysis',
      skills: ['Python', 'SQL', 'Bash', 'pandas', 'PySpark', 'scikit-learn'],
    },
    {
      name: 'Pipelines and databases',
      skills: ['Airflow', 'dbt', 'Great Expectations', 'Vertica', 'PostgreSQL', 'MySQL'],
    },
    {
      name: 'Cloud and platforms',
      skills: ['AWS', 'Amazon S3', 'Amazon EC2', 'Amazon RDS', 'SFTP', 'Jenkins', 'Git', 'Selenium'],
    },
    {
      name: 'Reporting and BI',
      skills: ['Tableau', 'Metabase', 'Qlik Sense'],
    },
    {
      name: 'Tools',
      skills: ['PyCharm', 'Jira', 'Confluence', 'Notion', 'Asana', 'Miro', 'Microsoft Office'],
    },
  ],
}

resume.skills = resume.skillGroups.flatMap((group) => group.skills)

export function phoneHref(phone = resume.phone) {
  const digits = phone.replace(/\D/g, '')
  return digits.length === 10 ? `+1${digits}` : digits
}

export function resumePlainText(data = resume) {
  const lines = [
    data.name,
    data.title,
    `${data.email} | ${data.phone} | ${data.location}`,
    data.linkedin,
    data.github,
    siteUrl,
    '',
    'SUMMARY',
    data.summary,
    '',
    'EXPERIENCE',
  ]

  for (const job of data.work) {
    const company = job.note ? `${job.company} (${job.note})` : job.company
    lines.push(`${job.role}, ${company}, ${job.location}`)
    lines.push(job.period)
    for (const bullet of job.bullets) lines.push(`- ${bullet}`)
    lines.push('')
  }

  lines.push('EDUCATION')
  for (const edu of data.education) {
    lines.push(`${edu.degree}, ${edu.school}, ${edu.location}, ${edu.year}`)
  }

  lines.push('', 'SKILLS')
  for (const group of data.skillGroups) {
    lines.push(`${group.name}: ${group.skills.join(', ')}`)
  }

  lines.push('', 'CONTACT')
  lines.push(`Email: ${data.email}`)
  lines.push(`Phone: ${data.phone}`)
  lines.push(`Location: ${data.location}`)
  lines.push(`LinkedIn: ${data.linkedin}`)
  lines.push(`GitHub: ${data.github}`)

  return `${lines.join('\n')}\n`
}

export function personJsonLd(data = resume) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: data.name,
    jobTitle: data.title,
    email: data.email,
    telephone: phoneHref(data.phone),
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Wellington',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: data.education[0].school,
    },
    worksFor: {
      '@type': 'Organization',
      name: data.work[0].company,
    },
    sameAs: [data.linkedin, data.github],
    knowsAbout: data.skills,
    description: data.summary,
  }
}
