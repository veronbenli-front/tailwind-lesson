import React from 'react'
const styleBorder = 'border-2 border-almost-black rounded-lg'
const styleFilled = 'bg-almost-black text-white rounded-lg font-bold px-6 py-2 mx-0 hover:bg-almost-white hover:text-almost-black'

const Button = ({
    children,
    hasBorder = false,
    isFilled = false
}) => {
    return (
        <button className={`text-medium-gray px-4 py-2 ${hasBorder && styleBorder} ${isFilled && styleFilled}`}>{children}</button>
    )
}

export default Button