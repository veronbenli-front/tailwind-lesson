import React from 'react'
import { FEATURES, COMPANY } from '../header/constants'
import NavItem from '../nav-item'
import MenuItem from '../menu-item'
import Button from '../button'

const MobilMenu = ({ isMenuOpen = false }) => {
    return (
        <>
            <div className={`absolute top-0 left-0 right-0 min-h-[150vh] bg-almost-black opacity-50 z-10 ${isMenuOpen ? 'flex' : 'hidden'}`} />
            <div className={`absolute top-0 right-0 w-1/2 justify-center min-h-[150vh] bg-white z-20 ${isMenuOpen ? 'flex' : 'hidden'}`}>
                <nav className="my-20 mx-5 space-y-4 text-lj">
                    <NavItem text="features">
                        <div className="flex flex-col space-y-5 p-2" >
                            {FEATURES.map(({ text, icon }) => (<MenuItem key={text} text={text} icon={icon} />))}
                        </div>
                    </NavItem>
                    <NavItem text="company">
                        <div className="flex flex-col space-y-5 p-2" >
                            {COMPANY.map(({ text, icon }) => (<MenuItem key={text} text={text} icon={icon} />))}
                        </div>
                    </NavItem>
                    <NavItem text="careers" />
                    <NavItem text="about" />
                    <div className="flex flex-col space-y-5 p-2">
                        <Button>Login</Button>
                        <Button hasBorder={true}>Register</Button>
                    </div>
                </nav>
            </div>
        </>
    )
}

export default MobilMenu