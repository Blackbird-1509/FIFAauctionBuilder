import Image from "next/image"
import Link from "next/link"

export default function Home(){
  return(
    <div className="bg-[url(/bg.jpg)] h-screen w-screen bg-cover bg-center bg-no-repeat scroll-auto">
    <div className="absolute bottom-80 right-78">
      <p className="text-6xl font-bold text-[#26FFC7] font-ea">AUCTION</p>
    </div>
    <div>
      <Link href="/mainmenu">
      <button className="absolute bottom-20 right-45 py-1 px-50 border-2 border-[#26FFC7] text-black font-ea bg-transparent hover:bg-[#26FFC7] transition-all duration-300 text-3xl">GOOOOO</button>
      </Link>
    </div>
    </div>
  )
}