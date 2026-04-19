import Logo from '../../images/logo.svg'
import NavItem from '../nav-item'
import NavMenu from '../nav-menu'
import { FEATURES, COMPANY } from './constants.js'
import Button from '../button'

const Header = () => {
    return (
        <header className='flex items-center'>
            <img src={Logo} alt="Logo" />
            <nav className='flex space-x-6 ml-10 items-center'>
                <NavItem text="Features">
                    <NavMenu items={FEATURES} />
                </NavItem>
                <NavItem text="Company">
                    <NavMenu items={COMPANY} />
                </NavItem>
                <NavItem text="Careers" />
                <NavItem text="About" />
            </nav>
            <div className="ml-auto flex space-x-3">
                <Button>Login</Button>
                <Button hasBorder={true}>Register</Button>
            </div>
        </header>
    )
}

export default Header