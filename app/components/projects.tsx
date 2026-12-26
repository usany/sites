interface LocalizedText {
  en: string;
  ko: string;
}

interface Project {
  id: string;
  title: string;
  description: LocalizedText;
  subdescription?: LocalizedText;
  tags: LocalizedText[];
  link?: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 'project-1',
    title: 'KHUSAN-쿠우산',
    description: {
      en: 'KHU campus umbrella sharing platform',
      ko: 'KHU 캠퍼스 우산 공유 플랫폼',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-2',
    title: 'KHUBUS-쿠우버스',
    description: {
      en: 'KHU campus bus notifications',
      ko: 'KHU 캠퍼스 버스 알림',
    },
    tags: [
      { en: 'Campus entry bus', ko: '교내 진입 버스' },
      { en: 'Campus shuttle bus', ko: '캠퍼스 셔틀버스' },
      { en: 'Commuter bus', ko: '통학버스' },
    ],
    link: 'https://bus.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-3',
    title: 'KHUKIE-쿠우키',
    description: {
      en: 'KHU campus cafeteria menus',
      ko: 'KHU 캠퍼스 식당 메뉴',
    },
    tags: [{ en: 'Meal images', ko: '식단 이미지' }],
    link: 'https://cookie.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-4',
    title: 'KHUEARTH-교환학생 정보 탐색',
    description: {
      en: 'KHU exchange student information',
      ko: 'KHU 교환학생 정보',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://soil.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-5',
    title: 'KHURADIO-뉴스 팟캐스트',
    description: {
      en: 'KHU news podcast',
      ko: 'KHU 뉴스 팟캐스트',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://news.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-6',
    title: 'KHUSANFable Rabbit and Tortoise-쿠우산페이블 토끼와 거북이',
    description: {
      en: 'KHUSAN Rabbit and Tortoise',
      ko: '쿠우산 토끼와 거북이',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://folk.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-7',
    title: 'KHUSAN PlatformDocs-쿠우산 플랫폼독스',
    description: {
      en: 'KHUSAN guide documentation',
      ko: '쿠우산 가이드 문서',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://begin.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-8',
    title: 'KHUSAN Recommend-쿠우산 전공 탐색',
    description: {
      en: 'KHUSAN guide documentation',
      ko: '쿠우산 가이드 문서',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://recommend.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-9',
    title: 'Envman',
    description: {
      en: 'Project Reinventing the Wheels [Code Name: Cinnamon]',
      ko: '프로젝트 바퀴의 재발명 [코드명: Cinnamon]',
    },
    subdescription: {
      en: 'There are many screen capture SaaS. However this one is mine.',
      ko: '많은 스크린샷 캡처 SaaS가 있습니다. 하지만 이것은 제 것입니다.',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://capturescreen.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-10',
    title: 'Screenshots Capture-스크린샷 캡처',
    description: {
      en: 'Project Reinventing the Wheels [Code Name: Cinnamon]',
      ko: '프로젝트 바퀴의 재발명 [코드명: Cinnamon]',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://poster.khusan.co.kr',
    github: 'https://github.com',
  },
  {
    id: 'project-11',
    title: 'Identity page-신원 페이지',
    description: {
      en: 'The current page.',
      ko: '현재 페이지.',
    },
    subdescription: {
      en: 'There are many screen capture SaaS. However this one is mine.',
      ko: '많은 PDF 병합 웹 서비스가 있습니다. 하지만 이것은 제 것입니다.',
    },
    tags: [
      { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
      { en: 'Real-time chat', ko: '실시간 채팅' },
      { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
      { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
    ],
    link: 'https://poster.khusan.co.kr',
    github: 'https://github.com',
  },
  // {
  //   id: 'project-11',
  //   title: 'Merge Markdown to PDF-마크다운을 PDF로 합치기',
  //   description: {
  //     en: 'Merge multiple markdown files into one PDF file.',
  //     ko: '마크다운 파일을 하나로 합치기.',
  //   },
  //   subdescription: {
  //     en: 'There are many screen capture SaaS. However this one is mine.',
  //     ko: '많은 PDF 병합 웹 서비스가 있습니다. 하지만 이것은 제 것입니다.',
  //   },
  //   tags: [
  //     { en: 'Umbrella & parasol sharing', ko: '우산, 양산 공유' },
  //     { en: 'Real-time chat', ko: '실시간 채팅' },
  //     { en: 'Points & ranking', ko: '포인트 적립 랭킹' },
  //     { en: 'Umbrella gallery SNS', ko: '우산 갤러리 SNS' },
  //   ],
  //   link: 'https://convertscreen.khusan.co.kr',
  //   github: 'https://github.com',
  // },
];

const groups: { title: LocalizedText; ids: string[] }[] = [
  {
    title: { en: 'KHU Campus Services', ko: 'KHU 캠퍼스 서비스' },
    ids: [
      'project-1',
      'project-2',
      'project-3',
      'project-4',
      'project-5',
      'project-8',
      'project-7',
    ],
  },
  {
    title: { en: 'Tools', ko: '도구' },
    ids: ['project-9', 'project-10', 'project-6', 'project-11'],
  },
];

export function Projects({ language }: { language: 'en' | 'ko' }) {
  return (
    <div className="grid gap-12">
      {groups.map((group) => (
        <section key={group.title.en} className="grid gap-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {group.title[language]}
          </h2>
          <div className="grid gap-6">
            {group.ids
              .flatMap((id) => projects.filter((project) => project.id === id))
              .map((project) => (
                <div
                  key={project.id}
                  className="group relative border border-neutral-200 dark:border-neutral-700 rounded-xl p-6 bg-white dark:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-600 hover:shadow-md dark:hover:shadow-xl"
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-neutral-700 dark:group-hover:text-neutral-50">
                      {project.title}
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                      {project.description[language]}
                    </p>
                    {project.subdescription && (
                      <p className="text-neutral-500 dark:text-neutral-500 text-sm leading-relaxed mt-2">
                        {project.subdescription[language]}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag.en}
                        className="inline-flex items-center bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-full text-xs font-semibold border border-blue-200 dark:border-blue-800"
                      >
                        {tag[language]}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group/link"
                      >
                        <span>Visit</span>
                        <span className="ml-1 group-hover/link:translate-x-1">→</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group/link"
                      >
                        <span>GitHub</span>
                        <span className="ml-1 group-hover/link:translate-x-1">→</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
