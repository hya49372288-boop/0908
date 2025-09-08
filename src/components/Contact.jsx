import React from 'react'

const contactText=[
  {
    link:"/",
    title:"KAKAO:h97ya",
  },{
    link:"mailto:h97ya@naver.com",
    title:"mail:h97ya@naver.com",
  }
]

const Contact = () => {
  return (
    <section id='contact'>
      <div className="contact_inner">
        <div className="contact_title">Contact</div>
        <div className="contact_lines" aria-hidden="true">
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>
        <div className="contact_text">
          <div className="text">
            {contactText.map((Contact,key)=>(
            <div key={key}>
              <a href="{contact.link" target='_blank' rel='noreferrer'>{Contact.title}</a>
            </div>
            ))}
          </div>
        </div>
        <div className="contact_lines bottom" aria-hidden="true">
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>
      </div>
    </section>
  )
}

export default Contact