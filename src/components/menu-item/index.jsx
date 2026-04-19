const MenuItem = ({ text = '', icon }) => {

    const iconImg = <img src={icon} alt={`${text} icon`} />;


    return (
        <div className="flex items-center">
            {icon && iconImg}
            <span className="ml-2 text-medium-gray hover:text-almost-black cursor-pointer">{text}</span>
        </div>
    )
}

export default MenuItem