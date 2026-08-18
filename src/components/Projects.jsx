import React from 'react'
import { motion } from 'framer-motion'
import { projects as projectsData } from '../asstets/asstets'

const Projects = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='projects'
      className='py-20 bg-[var(--color-dark-200)]'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold mb-4 text-center'>
          My <span className='text-[var(--color-purple)]'>Projects</span>
        </h2>
        <p className='text-gray-400 text-center'>
          Selected projects I've built — descriptions and links.
        </p>

        <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
          {projectsData.map((p) => (
            <motion.a
              key={p.title}
              href={p.demo || '#'}
              target='_blank'
              rel='noreferrer'
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.2 }}
              className='group block rounded-2xl border border-white/10 bg-white/5 p-6 text-left shadow-lg backdrop-blur-sm hover:scale-[1.01] transition-transform'
            >
              <img src={p.image} alt={p.title} className='mb-4 h-40 w-full rounded-md object-cover' />
              <h3 className='mb-2 text-xl font-semibold text-white'>{p.title}</h3>
              <p className='mb-4 text-gray-300'>{p.description}</p>
              <div className='flex flex-wrap gap-2'>
                {p.tech.map((t) => (
                  <span key={t} className='rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-gray-200'>
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Projects
