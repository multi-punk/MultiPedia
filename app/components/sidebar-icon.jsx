'use client'

import { useEffect } from 'react'

export function SidebarIcon() {
  useEffect(() => {
    const injectSidebarIcon = ({
      hrefIncludes,
      textMatch,
      src,
      alt,
      skip,
      width = 24,
      height = 24,
    }) => {
      const links = document.querySelectorAll(`.nextra-sidebar a[href*="${hrefIncludes}"]`)

      links.forEach((link) => {
        if (link.querySelector('.custom-sidebar-icon')) {
          return
        }
        if (skip?.(link)) {
          return
        }

        const linkText = link.textContent?.trim()
        if (!textMatch(linkText)) {
          return
        }

        const icon = document.createElement('img')
        icon.src = src
        icon.alt = alt
        icon.className = 'custom-sidebar-icon'
        icon.style.cssText = `
            width: ${width}px;
            height: ${height}px;
            min-width: ${width}px;
            object-fit: fill;
          `

        if (link.firstChild) {
          link.insertBefore(icon, link.firstChild)
        } else {
          link.appendChild(icon)
        }
      })
    }

    const run = () => {
      document.querySelectorAll('.custom-sidebar-icon').forEach((icon) => {
        if (!icon.closest('.nextra-sidebar')) {
          icon.remove()
        }
      })

      injectSidebarIcon({
        hrefIncludes: 'guides/achievements',
        textMatch: (t) => t === 'Достижения и задания' || t?.includes('Достижения и задания'),
        src: '/assets/guides/achievements/achievements_logo.avif',
        alt: 'Манускрипт',
      })      

      injectSidebarIcon({
        hrefIncludes: 'guides/barrier',
        textMatch: (t) => t === 'Граница мира' || t?.includes('Граница мира'),
        src: '/assets/begginer_course/map.png',
        alt: 'Карта',
      })

      injectSidebarIcon({
        hrefIncludes: 'guides/territory',
        textMatch: (t) => t === 'Как занять территорию?' || t?.includes('Как занять территорию?'),
        src: '/assets/guides/territory/territory_staff.png',
        alt: 'Посох регистрации территории',
      })

      injectSidebarIcon({
        hrefIncludes: 'guides/chat',
        textMatch: (t) => t === 'Чат на сервере' || t?.includes('Чат на сервере'),
        src: '/assets/guides/chat/chat_logo.avif',
        alt: 'Лого чата',
      })

      injectSidebarIcon({
        hrefIncludes: 'guides/trading',
        textMatch: (t) => t === 'Торговля' || t?.includes('Торговля'),
        src: '/assets/guides/trading/trade_logo.avif',
        alt: 'Лого торговли',
        width: 40,
        height: 20,
      })

      injectSidebarIcon({
        hrefIncludes: 'cooking/getting_started',
        textMatch: (t) => t === 'Первые шаги' || t?.includes('Первые шаги'),
        src: '/assets/guides/cooking/stackburger.png',
        alt: 'Первые шаги',
      })

      injectSidebarIcon({
        hrefIncludes: 'cooking/ingredients',
        textMatch: (t) =>
          t === 'Ингредиенты и подготовка' || t?.includes('Ингредиенты и подготовка'),
        src: '/assets/guides/cooking/flint_knife_alt_item.png',
        alt: 'Ингредиенты и подготовка',
      })

      injectSidebarIcon({
        hrefIncludes: 'cooking/process',
        textMatch: (t) => t === 'Процесс готовки' || t?.includes('Процесс готовки'),
        src: '/assets/guides/cooking/recipe_fragment.png',
        alt: 'Процесс готовки',
      })

      injectSidebarIcon({
        hrefIncludes: 'cooking/serving',
        textMatch: (t) => t === 'Сервировка и подача' || t?.includes('Сервировка и подача'),
        src: '/assets/guides/cooking/wooden_plate_item.png',
        alt: 'Сервировка и подача',
      })

      injectSidebarIcon({
        hrefIncludes: 'cooking/special_dishes',
        textMatch: (t) => t === 'Крафт и выпечка' || t?.includes('Крафт и выпечка'),
        src: '/assets/guides/cooking/berry_pie.png',
        alt: 'Крафт и выпечка',
      })

      injectSidebarIcon({
        hrefIncludes: 'items_and_blocks/multigem',
        textMatch: (t) => t === 'Самоцвет' || t?.includes('Самоцвет'),
        src: '/assets/items_and_blocks/multi_gem.png',
        alt: 'Самоцвет',
        skip: (link) =>
          !!link.querySelector('img[src*="items_and_blocks"]'),
      })

      injectSidebarIcon({
        hrefIncludes: 'items_and_blocks/stack_of_multigems',
        textMatch: (t) => t === 'Стопка самоцветов' || t?.includes('Стопка самоцветов'),
        src: '/assets/items_and_blocks/stack_of_multigems.avif',
        alt: 'Стопка самоцветов',
        skip: (link) =>
          !!link.querySelector('img[src*="items_and_blocks"]'),
      })

      injectSidebarIcon({
        hrefIncludes: 'items_and_blocks/block_of_multigems',
        textMatch: (t) => t === 'Блок самоцветов' || t?.includes('Блок самоцветов'),
        src: '/assets/items_and_blocks/block_of_multigems.avif',
        alt: 'Блок самоцветов',
        skip: (link) =>
          !!link.querySelector('img[src*="items_and_blocks"]'),
      })

      injectSidebarIcon({
        hrefIncludes: 'items_and_blocks/gem_bag',
        textMatch: (t) => t === 'Сумка с самоцветами' || t?.includes('Сумка с самоцветами'),
        src: '/assets/items_and_blocks/bag_multigems_logo.avif',
        alt: 'Сумка с самоцветами',
        skip: (link) =>
          !!link.querySelector('img[src*="items_and_blocks"]'),
      })

      injectSidebarIcon({
        hrefIncludes: 'items_and_blocks/purse',
        textMatch: (t) => t === 'Кошелёк' || t?.includes('Кошелёк'),
        src: '/assets/items_and_blocks/closed_purse.avif',
        alt: 'Кошелёк',
        skip: (link) =>
          !!link.querySelector('img[src*="items_and_blocks"]'),
      })

      injectSidebarIcon({
        hrefIncludes: 'dungens_and_creepers/basics',
        textMatch: (t) => t === 'Основы' || t?.includes('Основы'),
        src: '/assets/dungeons_and_creepers/creeper_vault_key.png',
        alt: 'Зелёный ключ',
      })

      injectSidebarIcon({
        hrefIncludes: 'dungens_and_creepers/boss-totemnik',
        textMatch: (t) => t === 'Босс тотемник' || t?.includes('Босс тотемник'),
        src: '/assets/dungeons_and_creepers/green_boss_core.png',
        alt: 'Ядро босса тотемника',
      })

      injectSidebarIcon({
        hrefIncludes: 'dungens_and_creepers/boss-fleytist',
        textMatch: (t) => t === 'Босс флейтист' || t?.includes('Босс флейтист'),
        src: '/assets/dungeons_and_creepers/purple_boss_core.png',
        alt: 'Ядро босса флейтиста',
      })

      injectSidebarIcon({
        hrefIncludes: 'dungens_and_creepers/boss-sklep',
        textMatch: (t) => t === 'Босс склеп' || t?.includes('Босс склеп'),
        src: '/assets/dungeons_and_creepers/yellow_boss_core.png',
        alt: 'Ядро босса склепа',
      })

      injectSidebarIcon({
        hrefIncludes: 'dungens_and_creepers/pipe-logistics',
        textMatch: (t) => t === 'Продвинутая логистика' || t?.includes('Продвинутая логистика'),
        src: '/assets/dungeons_and_creepers/pipe_ui_graphic.png',
        alt: 'Продвинутая логистика',
      })
    }

    run()
    const timeout = setTimeout(run, 100)

    const observer = new MutationObserver(run)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      clearTimeout(timeout)
      observer.disconnect()
    }
  }, [])

  return null
}
