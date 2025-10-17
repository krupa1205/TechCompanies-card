import React from 'react'
import {Bookmark} from 'lucide-react'
import Card from './Components/Card.jsx'


const App = () => {


  const jobOpenings = [
  {
    BrandLogo: "https://tse1.mm.bing.net/th/id/OIP.5MoH8qTW_swxJ-jDBlOd8QHaFj?pid=Api&P=0&h=220",
    CompanyName: "Meta",
    DatePosted: "5 days ago",
    Tag1: "Full-time",
    Tag2: "Senior Level",
    position:" UI/UX Designer",
    PayPerHour: "$95",
    Location: "London, United Kingdom"
  },
  {
    BrandLogo: "https://tse1.mm.bing.net/th/id/OIP.dLl9UyA6y1GTydI-npnoygHaHv?pid=Api&P=0&h=220",
    CompanyName: "Amazon",
    DatePosted: "2 weeks ago",
    Tag1: "Part-time",
    Tag2: "Junior Level",
     position:"backend Developer",
    PayPerHour: "$42",
    Location: "Mumbai, India"
  },
  {
    BrandLogo: "https://tse4.mm.bing.net/th/id/OIP._gmdrZwZCMJSC-nHx1L37gHaHa?pid=Api&P=0&h=220",
    CompanyName: "Apple",
    DatePosted: "10 days ago",
    Tag1: "Full-time",
    Tag2: "Mid Level",
     position:"Data Analyst",
    PayPerHour: "$78",
    Location: "Cupertino, USA"
  },
  {
    BrandLogo: "https://tse2.mm.bing.net/th/id/OIP.6wPjrt0YyUpBPuP6ApKjowHaHa?pid=Api&P=0&h=220",
    CompanyName: "Netflix",
    DatePosted: "Frontend Developer",
    Tag1: "Full-time",
    Tag2: "Senior Level",
     position:"Frontend Developer",
    PayPerHour: "$88",
    Location: "Los Angeles, USA"
  },
  {
    BrandLogo: "https://tse1.mm.bing.net/th/id/OIP.WZEsF8Yzchv1bEJgr7AiZAHaHa?pid=Api&P=0&h=220",
    CompanyName: "Google",
    DatePosted: "1 week ago",
    Tag1: "Internship",
    Tag2: "Entry Level",
     position:"Cloud Architect",
    PayPerHour: "$25",
    Location: "Hyderabad, India"
  },
  {
    BrandLogo: "https://tse3.mm.bing.net/th/id/OIP.VhknVB80Wi7s22YHKKfsvwHaHa?pid=Api&P=0&h=220",
    CompanyName: "Microsoft",
    DatePosted: "4 days ago",
    Tag1: "Full-time",
    Tag2: "Senior Level",
     position:"DevOps Engineer",
    PayPerHour: "$92",
    Location: "Seattle, USA"
  },
  {
    BrandLogo: "https://tse4.mm.bing.net/th/id/OIP.vb7M9BrGJeJj2IHzN9UOqAHaHg?pid=Api&P=0&h=220",
    CompanyName: "OpenAI",
    DatePosted: "2 weeks ago",
    Tag1: "Remote",
    Tag2: "Mid Level",
     position:"Data Engineer",
    PayPerHour: "$80",
    Location: "Remote"
  },
  {
    BrandLogo: "https://tse4.mm.bing.net/th/id/OIP.dKwXxbLHqFsfJq5VMm77sgHaH8?pid=Api&P=0&h=220",
    CompanyName: "Tesla",
    DatePosted: "10 weeks ago",
    Tag1: "Full-time",
    Tag2: "Senior Level",
     position:"Product Manager",
    PayPerHour: "$85",
    Location: "Berlin, Germany"
  },
  {
    BrandLogo: "https://tse1.mm.bing.net/th/id/OIP.ZHfkJm52IVVfUeK4f-RnIgHaHa?pid=Api&P=0&h=220",
    CompanyName: "NVIDIA",
    DatePosted: "6 days ago",
    Tag1: "Contract",
    Tag2: "Junior Level",
     position:"Data Scientist",
    PayPerHour: "$50",
    Location: "Bangalore, India"
  },
  {
    BrandLogo: "https://tse2.mm.bing.net/th/id/OIP.tBxqXYGufdbsXBFIzBRm-wHaHa?pid=Api&P=0&h=220",
    CompanyName: "Adobe",
    DatePosted: "3 weeks ago",
    Tag1: "Full-time",
    Tag2: "Mid Level",
     position:"Software Engineer",
    PayPerHour: "$70",
    Location: "Noida, India"
  }
];


  
  return (
    <div className='parent'>
    {jobOpenings.map(function(elem){
      return <Card company={elem.CompanyName}
       brand={elem.BrandLogo}
        date={elem.DatePosted} 
        pay={elem.PayPerHour} 
        location={elem.Location}
        pos={elem.position}
        tag1={elem.Tag1}
        tag2={elem.Tag2}

        />
    }
    )}
      


    </div>
  )
}

export default App