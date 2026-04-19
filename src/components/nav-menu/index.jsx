

import MenuItem from "../menu-item"

const NavMenu = ({ items = [] }) => {
    return (
        <div className='flex flex-col px-4 py-2 bg-almost-white drop-shadow rounded-lg absolute top-10 right-0 w-36 space-y-2 z-20'>
            {items.map((item, index) => <MenuItem key={index} text={item.text} icon={item.icon} />)}
        </div>
    )
}

export default NavMenu