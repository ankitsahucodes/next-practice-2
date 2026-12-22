'use client'

import { usePathname } from "next/navigation"

export default function BlogNotFound() {
    const a = usePathname();
    console.log(a)
  return (
    <div>
      <h1>Page not Found!</h1>
    </div>
  )
}


