/* eslint-disable import/no-anonymous-default-export */
export default {
  index: {
    title: "Главная",
    display: "hidden"
  },
  in_development: {
    title: "Статья в разработке",
    display: "hidden",
    theme: {
      toc: false,
      pagination: false,
      breadcrumb: false,
      timestamp: false,
      layout: "full"
    }
  },
  blog: {
    title: "Новости",
    type: "page",
    theme: {
      collapsed: false,
    },
  },
  "---": {
    type: "separator",
    title: "MP SMP"
  },
  rules: {
    title: "Правила",
    type: "page"
  },
  faq: {
    title: "FAQ",
    type: "page"
  },
  begginer_course: {
    title: 'Курс для новичков'
  },
  guides: {
    title: 'Руководства'
  },
  items_and_blocks: {
    title: 'Предметы и Блоки'
  },
  "---2": {
    type: "separator",
    title: "Multi PUNK Мини игры"
  },
  minigames_rules: {
    title: "Правила"
  },
};
