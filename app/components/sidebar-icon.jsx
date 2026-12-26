'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const toCssSize = (value) => (typeof value === 'number' ? `${value}px` : value)

const normalizeRoute = (raw) =>
  '/' + raw.split(/[?#]/)[0].trim().replace(/^\/+|\/+$/g, '')

const SIDEBAR_ICONS = [
  {
    path: '/guides/achievements',
    src: '/assets/guides/achievements/achievements_logo.avif',
    alt: 'Манускрипт',
  },
  {
    path: '/guides/barrier',
    src: '/assets/begginer_course/map.png',
    alt: 'Карта',
  },
  {
    path: '/guides/territory',
    src: '/assets/guides/territory/territory_staff.png',
    alt: 'Посох регистрации территории',
  },
  {
    path: '/guides/chat',
    src: '/assets/guides/chat/chat_logo.avif',
    alt: 'Лого чата',
  },
  {
    path: '/guides/trading',
    src: '/assets/guides/trading/trade_logo.avif',
    alt: 'Лого торговли',
    width: 40,
    height: 20,
  },
  {
    path: '/guides/mail',
    src: '/assets/guides/mail/mail_logo.avif',
    alt: 'Лого почты',
    width: 23,
    height: 23,
  },
  {
    path: '/guides/cooking/getting_started',
    src: '/assets/guides/cooking/stackburger.png',
    alt: 'Первые шаги',
  },
  {
    path: '/guides/cooking/ingredients',
    src: '/assets/guides/cooking/flint_knife_alt_item.png',
    alt: 'Ингредиенты и подготовка',
  },
  {
    path: '/guides/cooking/process',
    src: '/assets/guides/cooking/recipe_fragment.png',
    alt: 'Процесс готовки',
  },
  {
    path: '/guides/cooking/serving',
    src: '/assets/guides/cooking/wooden_plate_item.png',
    alt: 'Сервировка и подача',
  },
  {
    path: '/guides/cooking/special_dishes',
    src: '/assets/guides/cooking/berry_pie.png',
    alt: 'Крафт и выпечка',
  },
  {
    path: '/items_and_blocks/trading_items/multigem',
    src: '/assets/items_and_blocks/multi_gem.png',
    alt: 'Самоцвет',
  },
  {
    path: '/items_and_blocks/trading_items/stack_of_multigems',
    src: '/assets/items_and_blocks/stack_of_multigems.avif',
    alt: 'Стопка самоцветов',
  },
  {
    path: '/items_and_blocks/trading_items/block_of_multigems',
    src: '/assets/items_and_blocks/block_of_multigems.avif',
    alt: 'Блок самоцветов',
  },
  {
    path: '/items_and_blocks/trading_items/gem_bag',
    src: '/assets/items_and_blocks/bag_multigems_logo.avif',
    alt: 'Сумка с самоцветами',
  },
  {
    path: '/items_and_blocks/trading_items/purse',
    src: '/assets/items_and_blocks/closed_purse.avif',
    alt: 'Кошелёк',
  },
  {
    path: '/items_and_blocks/trading_items/shop_block',
    src: '/assets/items_and_blocks/shop_block_logo.avif',
    alt: 'Магзин',
  },
  {
    path: '/items_and_blocks/boss_items/green_boss_core',
    src: '/assets/dungeons_and_creepers/green_boss_core.png',
    alt: 'Зелёное ядро',
  },
  {
    path: '/items_and_blocks/boss_items/purple_boss_core',
    src: '/assets/dungeons_and_creepers/purple_boss_core.png',
    alt: 'Фиолетовое ядро',
  },
  {
    path: '/items_and_blocks/boss_items/yellow_boss_core',
    src: '/assets/dungeons_and_creepers/yellow_boss_core.png',
    alt: 'Жёлтое ядро',
  },
  {
    path: '/items_and_blocks/boss_items/pickatrow',
    src: '/assets/dungeons_and_creepers/pickatrow_icon.png',
    alt: 'Хваторанг',
  },
  {
    path: '/items_and_blocks/boss_items/magic_flute',
    src: '/assets/dungeons_and_creepers/fluit_icon.png',
    alt: 'Магическая флейта',
  },
  {
    path: '/items_and_blocks/boss_items/staff_sklep',
    src: '/assets/dungeons_and_creepers/staff_sklep_icon.png',
    alt: 'Посох склепа',
  },
  {
    path: '/items_and_blocks/mail/mailbox',
    src: '/assets/guides/mail/mail_logo.avif',
    alt: 'Почтовый ящик',
    width: 23,
    height: 23,
  },
  {
    path: '/items_and_blocks/mail/letter',
    src: '/assets/emoji/mail_item.png',
    alt: 'Письмо',
  },
  {
    path: '/guides/dungens_and_creepers/basics',
    src: '/assets/dungeons_and_creepers/creeper_vault_key.png',
    alt: 'Зелёный ключ',
  },
  {
    path: '/guides/dungens_and_creepers/boss-totemnik',
    src: '/assets/dungeons_and_creepers/green_boss_core.png',
    alt: 'Ядро босса тотемника',
  },
  {
    path: '/guides/dungens_and_creepers/boss-fleytist',
    src: '/assets/dungeons_and_creepers/purple_boss_core.png',
    alt: 'Ядро босса флейтиста',
  },
  {
    path: '/guides/dungens_and_creepers/boss-sklep',
    src: '/assets/dungeons_and_creepers/yellow_boss_core.png',
    alt: 'Ядро босса склепа',
  },
  {
    path: '/guides/dungens_and_creepers/pipe-logistics',
    src: '/assets/dungeons_and_creepers/pipe_ui_graphic.png',
    alt: 'Продвинутая логистика',
  },

]

const SIDEBAR_ICONS_KEY = SIDEBAR_ICONS.map(
  (item) => `${item.path ?? item.href ?? item.hrefIncludes}:${item.src}`
).join('|')

export function SidebarIcon() {
  const pathname = usePathname()

  useEffect(() => {
    const run = () => {
      const sidebarLinks = []
      document
        .querySelectorAll(
          '.nextra-sidebar a[href], .nextra-sidebar button[data-href], .nextra-mobile-nav a[href], .nextra-mobile-nav button[data-href]'
        )
        .forEach((link) => {
          const rawHref = link.getAttribute('href') || link.getAttribute('data-href') || ''
          if (!rawHref || rawHref.startsWith('#') || /^[a-z]+:/i.test(rawHref)) {
            return
          }
          sidebarLinks.push({ link, linkRoute: normalizeRoute(rawHref) })
        })

      const matchedLinks = new Set()

      const injectSidebarIcon = ({
        path,
        href,
        hrefIncludes,
        src,
        alt = '',
        size = 24,
        width = size,
        height = size,
      }) => {
        const rawTarget = path ?? href ?? hrefIncludes
        if (!rawTarget || !src) {
          return
        }

        const isExact = rawTarget.trim().startsWith('/')
        const targetRoute = normalizeRoute(rawTarget)
        const cssWidth = toCssSize(width)
        const cssHeight = toCssSize(height)

        sidebarLinks.forEach(({ link, linkRoute }) => {
          const isMatch = isExact
            ? linkRoute === targetRoute
            : linkRoute === targetRoute || linkRoute.endsWith(targetRoute)

          if (!isMatch) {
            return
          }

          matchedLinks.add(link)
          link.classList.add('has-custom-sidebar-icon')

          let icon = link.querySelector(':scope > .custom-sidebar-icon')
          if (!icon) {
            icon = document.createElement('img')
            icon.className = 'custom-sidebar-icon'
            link.insertBefore(icon, link.firstChild)
          }

          if (icon.getAttribute('src') !== src) {
            icon.setAttribute('src', src)
          }
          if (icon.getAttribute('alt') !== alt) {
            icon.setAttribute('alt', alt)
          }
          if (icon.style.width !== cssWidth) {
            icon.style.width = cssWidth
            icon.style.minWidth = cssWidth
          }
          if (icon.style.height !== cssHeight) {
            icon.style.height = cssHeight
            icon.style.minHeight = cssHeight
          }
        })
      }

      SIDEBAR_ICONS.forEach(injectSidebarIcon)

      document.querySelectorAll('.custom-sidebar-icon').forEach((icon) => {
        const parent = icon.parentElement
        if (!parent || !matchedLinks.has(parent)) {
          parent?.classList.remove('has-custom-sidebar-icon')
          icon.remove()
        }
      })
    }

    run()
    const timeout1 = setTimeout(run, 100)
    const timeout2 = setTimeout(run, 400)

    const observer = new MutationObserver(run)
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      clearTimeout(timeout1)
      clearTimeout(timeout2)
      observer.disconnect()
    }
  }, [pathname, SIDEBAR_ICONS_KEY])

  return null
}
