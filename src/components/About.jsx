import React from 'react'
import {motion} from 'framer-motion'
import fullpic from '../asstets/fullpic.png'
import { aboutInfo } from '../asstets/asstets'
const About = () => {
  return (
  <motion.div   
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true }}
    id='about'
    className='py-20 bg-[var(--color-dark-200)] text-white'
>
    <div className='container mx-auto px-6 text-center'>
        <h2 className='text-3xl md:text-5xl font-bold mb-6 text-center'>
          About <span className='text-[var(--color-purple)]'>Me</span>   
        </h2>
      <p className='mx-auto mb-16 max-w-2xl text-gray-400'>Get to know more about my background and passion.</p>
     <div className='flex flex-col lg:flex-row items-start gap-12 text-left'>
         {/* image and my journey */}
      <div className='w-full lg:w-[45%] flex justify-center'>
        <motion.img
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
            src={fullpic}
            alt='Profile'
        className='w-full max-w-[520px] aspect-[4/5] rounded-sm bg-black object-cover object-top shadow-2xl shadow-black/40'
        />

      </div>
        <motion.div  initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
        className='w-full lg:w-[55%]'>
        <div className='rounded-2xl p-0 lg:p-4'>
                <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>
          <p className='mb-6 max-w-2xl text-gray-300'>
                    I'm Kamrul Hasan Siyam, a Computer Science & Engineering student at AIUB with a passion for building modern and user-friendly web applications. I enjoy transforming ideas into responsive, scalable, and efficient digital solutions while continuously improving my technical skills.
                </p>
          <p className='mb-12 max-w-2xl text-gray-300'>
                    I have a strong foundation in front-end and back-end development, and I'm always eager to learn new technologies and frameworks. My goal is to contribute to innovative projects that make a positive impact on users' lives.
                </p>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  {aboutInfo.map((item) => {
                    const Icon = item.icon

                    const iconColor =
                      item.color === 'text-pink'
                        ? 'var(--color-pink)'
                        : item.color === 'text-blue'
                          ? 'var(--color-blue)'
                          : 'var(--color-purple)'

                    return (
                      <div
                        key={item.title}
                        className='rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-sm'
                      >
                        <Icon
                          className='mb-4 text-3xl'
                          style={{ color: iconColor }}
                        />
                        <h4 className='mb-3 text-xl font-semibold text-white'>
                          {item.title}
                        </h4>
                        <p className='text-gray-300'>
                          {item.description}
                        </p>
                      </div>
                    )
                  })}
                </div>

            </div>
        </motion.div>
     </div>
    </div>

         
  </motion.div>
  )
}

export default About
