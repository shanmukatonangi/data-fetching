import Link from "next/link"

const Navabar = () => {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
        <h1 className="text-2xl font-bold">Blogs.com</h1>

        <div className="space-x-4">
            <Link  href="/">Home</Link>
            <Link href="/blogs">Blogs</Link>
            <Link href="/create">Create</Link>
        </div>

      
    </nav>
  )
}

export default Navabar
