import React from 'react'

const skillText = [
  {
    title: "꿈을 설계하고 디자인하다.",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus ullam eligendi modi voluptates iure neque. Sapiente nam alias, incidunt eius est sint? Officiis asperiores ullam ducimus nam maxime! Dicta, at! ",
  },
  {
    title: "꿈을 설계하고 디자인하다.",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus ullam eligendi modi voluptates iure neque. Sapiente nam alias, incidunt eius est sint? Officiis asperiores ullam ducimus nam maxime! Dicta, at! ",
  },
  {
    title: "꿈을 설계하고 디자인하다.",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus ullam eligendi modi voluptates iure neque. Sapiente nam alias, incidunt eius est sint? Officiis asperiores ullam ducimus nam maxime! Dicta, at! ",
  },
  {
    title: "꿈을 설계하고 디자인하다.",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus ullam eligendi modi voluptates iure neque. Sapiente nam alias, incidunt eius est sint? Officiis asperiores ullam ducimus nam maxime! Dicta, at! ",
  },
  {
    title: "꿈을 설계하고 디자인하다.",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus ullam eligendi modi voluptates iure neque. Sapiente nam alias, incidunt eius est sint? Officiis asperiores ullam ducimus nam maxime! Dicta, at! ",
  },
]

const Skill = () => {
  return (
    <section id='skill'>
      <div className="skill_inner">
        <h2 className='skill_title'>
          Challenge <em>나의 도전</em>
        </h2>
        <div className="skill_desc">

          {
            skillText.map((skill, key) => (
              <div key={key}>
                <span>{key+1}</span>
                <h3>{skill.title}</h3>
                <p>{skill.desc}</p>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}

export default Skill