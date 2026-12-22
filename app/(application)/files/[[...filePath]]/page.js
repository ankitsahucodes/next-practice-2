
export const metadata = {
  title: {
    absolute: "My Files"
  }
}


export default async function File({ params }) {
  
  console.log(await params)
  const {filePath} = await params;
  return (
    <div>
      <h2>File <i>/{filePath?.join("/")}</i></h2>
    </div>
  );
}
