import React from 'react'

export const metadata = {
  title: 'Blogs'
}

async function page({params, searchParams}) {
    console.log("params",await params)
    console.log(await searchParams)
  return (
    <div>
      <h1>Welcome to Blogs Page</h1>
      <p>Blog 1</p>
      <p>Blog 2</p>
      <p>Blog 3</p>
    </div>
  )
}

export default page
