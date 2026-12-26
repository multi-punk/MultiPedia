import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'
import { CustomEmoji } from './app/components/custom-emoji'
import { ChangelogNote } from './app/components/changelog-note'
import { ToolTip } from './app/components/tool-tip'
import { CopyText } from './app/components/copy-text'
import { ItemInfobox } from './app/components/item-infobox'
import { CraftRecipe } from './app/components/craft-recipe'
import { StepList, StepItem } from './app/components/step-list'
import { ArticleLink } from './app/components/article-link'

const themeComponents = getThemeComponents()

export function useMDXComponents(components) {
  return {
    ...themeComponents,
    CustomEmoji,
    ChangelogNote,
    ToolTip,
    CopyText,
    ItemInfobox,
    CraftRecipe,
    StepList,
    StepItem,
    ArticleLink,
    ...components,
  }
}
