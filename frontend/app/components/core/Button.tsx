
export const PrimaryButton = ({ children, onClick, className }: { children: string, onClick?: () => void, className?: string }) => {
    return <button type="button" className={`text-center font-semibold rounded-lg focus:ring-blue-200 focus:none focus:outline-none hover:opacity-90 disabled:opacity-80 disabled:hover:opacity-80 relative overflow-hidden text-sm px-3 py-1.5 mr-4 min-h-[32px] flex items-center justify-center ${className || ""}`} onClick={onClick}>
        <div className="absolute inset-0 bg-blue-500 opacity-[16%] rounded-lg"></div>
        <div className="relative flex flex-row items-center justify-center gap-4"><p className="text-blue-500">{children}</p></div>
    </button>

}

export const SuccessButton = ({ children, onClick, className }: { children: string, onClick?: () => void, className?: string }) => {
    return <button type="button" className={`text-center font-semibold rounded-lg focus:ring-green-200 focus:none focus:outline-none hover:opacity-90 disabled:opacity-80 disabled:hover:opacity-80 relative overflow-hidden text-sm px-3 py-1.5 mr-4 min-h-[32px] flex items-center justify-center ${className || ""}`} onClick={onClick}>
        <div className="absolute inset-0 bg-green-500 opacity-[16%] rounded-lg"></div>
        <div className="relative flex flex-row items-center justify-center gap-4"><p className="text-green-500">{children}</p></div>
    </button>

} 