import { ReactNode } from "react"

export const DarkButton = ({ children, onClick, size = "small"}: {
    children: ReactNode,
    onClick: () => void,
    size?: "big" | "small"
}) => {
    return (
        <div onClick={onClick} className={`${size === "small" ? "text-xs" : "text-xl"}
        ${size === "small" ? "px-8 py-2" : "px-10 py-2"} hover:shadow-md cursor-pointer bg-purple-900 text-white rounded text-center`}>
            {children}
        </div>
    )
}