import { notFound } from 'next/navigation'
import data from '../../../data/recipes.json'
import Petitplats from '../Petitplat'
import '../../Designviews/styles.css'

export const instant = false

export default async function PetitplatPage({ params }) {
  const { slug } = await params
  const petitplat = data.find((item) => item.slug === slug)

  if (!petitplat) {
    notFound()
  }

  return <Petitplats {...petitplat} />
}


