import { useContext } from "react"
import { AppContext } from "../Context/AppContext"

const Footer = () => {
    const {name} = useContext(AppContext)
  return (
    <>
    <footer className="w-full bg-gray-900 text-white font-medium text-2xl text-center p-2">{name}@2026</footer>
    </>
  )
}

export default Footer