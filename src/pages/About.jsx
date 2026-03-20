import React from 'react'

const About = () => {
    return (
        <div className="w-full flex flex-col justify-center items-center text-center pt-16 px-6  text-white">

            <h1 className="text-3xl md:text-4xl font-semibold mb-4">
                This project is created for KODR Bootcamp
            </h1>

            <p className="text-gray-400 mb-2">
                This project was assigned by Anshu Bhaiya and the KODR team.
            </p>

            <p className="max-w-2xl text-gray-300 leading-relaxed">
                In this project, I built a fully functional movie streaming application using
                React, Redux, Hooks, and other modern frontend technologies.
            </p>
            <p className="text-gray-400 mt-3">
                Movie data is fetched using the TMDB API.
            </p>
        </div>
    )
}

export default About