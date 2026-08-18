import { useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false)

return (
    <nav className="fixed z-50 w-full bg-[#1a1a1a]/95 px-8 py-4 shadow-lg backdrop-blur-md border-b border-[#2d2d2d]">
        <div className="container mx-auto flex items-center justify-between gap-6">
            <a href="#home" className="text-3xl font-bold text-white">
                Kamrul Hasan
                <span className="text-[var(--color-purple)]"> Siyam</span>
                <span className="ml-2 inline-block h-4 w-4 rounded-full bg-[var(--color-purple)]" />
            </a>

            <div className="hidden md:flex md:items-center md:gap-8">
                <a
                    href="#home"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Home</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a
                    href="#about"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>About</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a
                    href="#skills"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Skill</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a
                    href="#projects"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Projects</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a
                    href="#contact"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Contact</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
            </div>
            <div className="md:hidden">
                {showMenu ? (
                    <FaXmark
                        className="h-6 w-6 cursor-pointer text-white"
                        onClick={() => setShowMenu(false)}
                    />
                ) : (
                    <FaBars
                        className="h-6 w-6 cursor-pointer text-white"
                        onClick={() => setShowMenu(true)}
                    />
                )}
            </div>
        </div>
        {
            showMenu && (
               <div className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg flex flex-col space-y-4 px-6 py-4 shadow-lg text-center justify-center">
                     <a   onClick={() => setShowMenu(!showMenu)}
                    href="#home"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Home</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a   onClick={() => setShowMenu(!showMenu)}
                    href="#about"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>About</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a   onClick={() => setShowMenu(!showMenu)}
                    href="#skills"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Skill</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a   onClick={() => setShowMenu(!showMenu)}
                    href="#projects"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Projects</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                <a   onClick={() => setShowMenu(!showMenu)}
                    href="#contact"
                    className="group relative text-white/80 transition-colors duration-300 hover:text-[var(--color-purple)]"
                >
                    <span>Contact</span>
                    <span className="absolute left-0 bottom-[-4px] h-0.5 w-0 bg-[var(--color-purple)] transition-all duration-300 group-hover:w-full" />
                </a>
                </div>
            )
        }


    </nav>
  )
}

export default Navbar
