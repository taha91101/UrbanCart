import React, { createContext, useContext, useState, ReactNode } from 'react'
import { PRODUCTS } from '../Constant/Data'

/* ---------------- Types ---------------- */

type Category = {
  id: string
  icon: string
  label: string
}

type AppDataContextType = {
    products: any[]
  categories: Category[]
  selectedCategory: string | null
  setSelectedCategory: (id: string) => void
}

/* ---------------- Context ---------------- */

 const AppDataContext = createContext<AppDataContextType | undefined>(undefined)

/* ---------------- Provider ---------------- */

export const AppDataProvider = ({ children }: { children: ReactNode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories: Category[] = [
    { id: 'electronics', icon: 'laptop-outline', label: 'Electronics' },
    { id: 'watches', icon: 'watch-outline', label: 'Watches' },
    { id: 'cameras', icon: 'camera-outline', label: 'Cameras' },
    { id: 'audio', icon: 'headset-outline', label: 'Audio' },
    { id: 'phones', icon: 'phone-portrait-outline', label: 'Phones' },
    { id: 'bags', icon: 'bag-outline', label: 'Bags' },
  ]

  const [products, setProducts] = useState(PRODUCTS)

  return (
    <AppDataContext.Provider
      value={{
        products,
        categories,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </AppDataContext.Provider>
  )
}

/* ---------------- Hook ---------------- */

export const useAppData = () => {
  const context = useContext(AppDataContext)
  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider')
  }
  return context
}
