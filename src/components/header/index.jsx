import React, { useState } from 'react'

import Logo from '../../images/logo.svg'
import NavItem from '../nav-item'
import NavMenu from '../nav-menu'
import iconMenu from '../../images/icon-menu.svg'
import iconClose from '../../images/icon-close-menu.svg'
import { FEATURES, COMPANY } from './constants.js'
import Button from '../button'
import MobilMenu from '../mobil-menu/mobil-menu'


const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    return (
        <header className='flex items-center mt-5'>
            <img src={Logo} alt="Logo" />
            <nav className='hidden xl:flex space-x-6 ml-10 items-center'>
                <NavItem text="Features">
                    <NavMenu items={FEATURES} />
                </NavItem>
                <NavItem text="Company">
                    <NavMenu items={COMPANY} />
                </NavItem>
                <NavItem text="Careers" />
                <NavItem text="About" />
            </nav>
            <div className="hidden xl:flex ml-auto items-center space-x-3">
                <Button>Login</Button>
                <Button hasBorder={true}>Register</Button>
            </div>
            <div
                className="flex items-center cursor-pointer z-30 ml-auto xl:hidden "
                onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <img src={isMenuOpen ? iconClose : iconMenu} alt="Menu" />
            </div>
            <MobilMenu isMenuOpen={isMenuOpen} />
        </header>
    )
}

export default Header