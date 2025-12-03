interface Button {
    bgColor: string,
    textColor: string,
    text: string,
    icon?: any
}

const Button = ({ bgColor, textColor, text, icon }: Button) => {
    return (
        <button className={`${bgColor} ${textColor} flex  items-center px-6 py-2 font-semibold rounded-lg transition-all duration-300 hover:shadow-md shadow-lemon cursor-pointer gap-3`}>
            {icon}
            {text}
        </button>
    );
}
 
export default Button;