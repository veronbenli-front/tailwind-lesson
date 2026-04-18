import Logo from '../../images/logo.svg'
import NavItem from '../nav-item'
import NavMenu from '../nav-menu'
import { FEATURES, COMPANY } from './constants.js'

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
        </header>
    )
}

export default Header