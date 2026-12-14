import Link from 'next/link'
import styles from './craft-recipe.module.css'

function renderIngredient(item) {
  if (typeof item === 'string') {
    return <span>{item}</span>
  }

  const label = item.name || ''
  return (
    <span>
      {item.href ? (
        <Link href={item.href} className={styles.ingredientLink}>
          {label}
        </Link>
      ) : (
        <span>{label}</span>
      )}
      {item.count ? <span className={styles.count}> × {item.count}</span> : null}
    </span>
  )
}

export function CraftRecipe({
  title = 'Рецепты крафта',
  ingredients = [],
  image,
  alt = 'Рецепт крафта',
  recipes,
}) {
  const rows =
    recipes && recipes.length > 0
      ? recipes
      : [{ ingredients, image, alt }]

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.thLeft}>Ингредиенты</th>
            <th className={styles.thRight}>{title}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx} className={styles.tr}>
              <td className={styles.tdIngredients}>
                {(row.ingredients || []).map((ing, idx, arr) => (
                  <div key={idx}>
                    {renderIngredient(ing)}
                    {idx < arr.length - 1 && (
                      <span className={styles.plus}> +</span>
                    )}
                  </div>
                ))}
              </td>
              <td className={styles.tdRecipe}>
                {row.image && (
                  <img
                    src={row.image}
                    alt={row.alt || alt}
                    className={styles.craftImg}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
