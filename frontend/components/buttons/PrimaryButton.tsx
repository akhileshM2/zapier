import { ReactNode } from "react"

export const PrimaryButton = ({ children, onClick, size = "small"}: {
    children: ReactNode,
    onClick: () => void,
    size?: "big" | "small"
}) => {
    return (
        <div onClick={onClick} className={`${size === "small" ? "text-xs" : "text-xl"}
        ${size === "small" ? "px-8 py-2" : "px-10 py-2"} hover:shadow-md cursor-pointer bg-amber text-white rounded-full text-center`}>
            {children}
        </div>
    )
}