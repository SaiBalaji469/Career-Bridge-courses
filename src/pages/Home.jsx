import React, { useEffect, useState } from 'react'
import HeroSection from '../components/HeroSection'
import Card from '../components/Card'

const Home = () => {

    const [courses, setCourses] = useState([])

    useEffect(()=>{
        async function getCourses(){
            const res = await fetch("https://courses-api-swart.vercel.app/api/courses")
            const data = await res.json()
            setCourses(data)
        }
        getCourses()
    }, [])
  return (
    <div> 
        <HeroSection />

        <div className='flex flex-wrap mt-5 mb-5'>
           {courses.map((course)=>(
             <Card card={course}/>
           ))}
        </div>

    </div>
  )
}

export default Home