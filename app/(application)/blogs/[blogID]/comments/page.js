import React from 'react'

async function Comment({params}) {
    console.log(await params)
    const paramsObj = await params;
    const {blogID} = await params;
    console.log(paramsObj)
  return (
    <div>
      <p>All comments on <strong>{blogID}</strong> page</p>
    </div>
  )
}

export default Comment
