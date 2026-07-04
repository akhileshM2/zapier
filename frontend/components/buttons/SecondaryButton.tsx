import { ReactNode } from "react"

export const SecondaryButton = ({ children, onClick, size = "small"}: {
    children: ReactNode,
    onClick: () => void,
    size?: "big" | "small"
}) => {
    return (
        <div onClick={onClick} className={`${size === "small" ? "text-xs" : "text-xl"}
        ${size === "small" ? "px-8 py-2" : "px-10 py-2"} hover:shadow-md cursor-pointer bg-white text-black border rounded-full`}>
            {children}
        </div>
    )
}