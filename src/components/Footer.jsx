const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='border-t border-white/10 bg-[var(--color-dark-100)] py-8 text-gray-400'>
      <div className='container mx-auto flex flex-col items-center justify-center gap-5 px-6 text-center'>
        <p>© {currentYear} Kamrul Hasan Siyam. All rights reserved.</p>
      
      </div>
    </footer>
  )
}

export default Footer
