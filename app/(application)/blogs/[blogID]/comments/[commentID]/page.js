
export default async function Comment({params}) {
    const paramsObj = await params;
 
    const {blogID, commentID} = paramsObj;
    console.log(paramsObj)
  return (
    <div>
      <p>Comment no. <i>{commentID} on blog <b>{blogID}</b></i></p>
    </div>
  )
}


