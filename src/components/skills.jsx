import React from 'react'
import { motion } from 'framer-motion'
import { skills as skillsData } from '../asstets/asstets'

const Skills = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='skills'
      className='py-20 bg-[var(--color-dark-200)]'
    >
      <div className='container mx-auto px-6 text-center'>
        <h2 className='text-3xl font-bold mb-4'>
          My <span className='text-[var(--color-purple)]'>Skills</span>
        </h2>
        <p className='text-gray-400'>
          Technologies I work with to bring ideas to life.
        </p>

        <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
          {skillsData.map((item) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                viewport={{ once: true, amount: 0.2 }}
                className='rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-lg backdrop-blur-sm'
              >
                <Icon className='mb-4 text-4xl text-[var(--color-purple)]' />
                <h3 className='mb-3 text-xl font-semibold text-white'>
                  {item.title}
                </h3>
                <p className='mb-5 text-gray-300'>{item.description}</p>
                <div className='flex flex-wrap gap-2'>
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className='rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-gray-200'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.section>

  )
}

export default Skills
