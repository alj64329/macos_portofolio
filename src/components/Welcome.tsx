import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'

interface FontWeight{
    [key:string]:{
        min:number,
        max:number,
        default:number
    }
}
const FONT_WEIGHT:FontWeight ={
    subtitle:{min:100, max:400, default:100},
    title:{min:400, max:900, default:400}
}

const renderText = 
({text, className, baseWeight =400}:
    {text:string, className:string, baseWeight:number})=>{
    return[...text].map((char, i)=>(
        <span key={i} className={className}
        style={{fontVariationSettings: `'wght' ${baseWeight}`}}>
            {char === ""?'\u00A0':char}
        </span>
    ))
}

const setupTextHover = (container:HTMLElement |null, type:string)=>{
    if(!container) return ()=>{}

    const letters = container.querySelectorAll("span")
    const {min, max, default:base} = FONT_WEIGHT[type]

    const animateLetter = (letter:HTMLSpanElement, weight:number, duration:number= 0.25)=>{
        return gsap.to(letter, {
            duration, 
            ease:"power2.out",
            fontVariationSettings:`'wght' ${weight}`,
        })
    }

    const handleMouseMove = (e:MouseEvent)=>{
        const {left} = container.getBoundingClientRect()
        const mouseX = e.clientX - left

        letters.forEach((letter)=>{
            const {left:l, width:w} = letter.getBoundingClientRect()
            const distance = Math.abs(mouseX - (l-left +w/2))
            const intensity = Math.exp(-(distance **2)/2000)

            animateLetter(letter, min+(max-min)* intensity)
        })
    }

    const handleMouseLeave = ()=>{
        letters.forEach((letter)=>animateLetter(letter, base, 0.3))
    }

    container.addEventListener("mousemove", handleMouseMove)
    container.addEventListener("mouseleave", handleMouseLeave)

    return ()=>{
        container.removeEventListener("mousemove", handleMouseMove)
        container.removeEventListener("mouseleave", handleMouseLeave) 
    }
}

type Props = {}

const Welcome = (props: Props) => {
    const titleRef = useRef(null)
    const subtitleRef = useRef(null)

    useGSAP(()=>{
       const titleCleanup = ()=>setupTextHover(titleRef.current, 'title')
       const subtitleCleanup =()=>setupTextHover(subtitleRef.current, 'subtitle')

       return ()=>{
        subtitleCleanup()
        titleCleanup()
       }
    },[])
  return (
    <section id="welcome">
        <p
        ref={subtitleRef}>
            {renderText(
                {text:"Hey, I'm Ayaka! Welcome to my",
                className:'text-3xl font-georama',
                baseWeight:100})}
        </p>
        <h1
        ref={titleRef}
        className='mt-7'>
            {renderText({
                text:"portfolio",
                className:"text-9xl italic font-georama",
                baseWeight:400})}</h1>
    </section>
  )
}

export default Welcome