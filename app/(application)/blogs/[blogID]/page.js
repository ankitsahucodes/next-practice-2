import { notFound } from 'next/navigation';
import React from 'react'

export async function generateMetadata({params}) {
  const {blogID} = await params;
  return {
    title: `Blog ${blogID}`
  }
}

export default async function Blog({params}) {
    console.log(await params)
    

    const { blogID } = await params;

    if (!/^\d+$/.test(blogID)){
      notFound()
    }
  return (
    <div>
      <h2>Blog {blogID}</h2>
    </div>
  )
}

