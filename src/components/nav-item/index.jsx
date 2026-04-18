import React from 'react'
import { useState } from 'react'
import ArrowDownIcon from '../../images/icon-arrow-down.svg'
import ArrowUpIcon from '../../images/icon-arrow-up.svg'

const NavItem = ({ text = '', children }) => {
    const [selected, setSelected] = useState('')
    const arrowIcon = <img src={children && selected === text ? ArrowUpIcon : ArrowDownIcon} alt="Arrow Down" />

    return (
        <div className='relative'>
            <div className='flex items-center space-x-2 cursor-pointer'>
                <span
                    className='text-medium-gray hover:text-almost-black'
                    onClick={() => children && setSelected(text !== selected ? text : '')}
                >
                    {text}
                </span>
                {children && arrowIcon}
            </div>
            {selected && children}
        </div>
    )
}

export default NavItem