import { useEffect, useLayoutEffect } from "react"

const UseLayoutEffectHook = () => {

    // Run this useEffect snippet you will notice a flicker when loading 
    useEffect(() => {
        document.body.style.backgroundColor = "Teal"
        document.body.style.color = "white"
        console.log("Message From useEffect")
    }, [])

    // Run this useLayoutEffect snippet so you can't see anyh flickring whilte loading 
    // useLayoutEffect(() => {
    //     document.body.style.backgroundColor = "RoyalBlue"
    //     document.body.style.color = "white"
    //     console.log("Message From useLayoutEffect")
    // }, [])
  return (
    <>
    <div className="min-h-screen w-full flex items-center justify-center">
        <h1 className="text-4xl font-bold">Hello World</h1>
    </div>
    </>
  )
}

export default UseLayoutEffectHook