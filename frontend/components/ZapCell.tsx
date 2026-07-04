
export const ZapCell = ({name, index, onClick}: {
    name?: string,
    index: number,
    onClick: () => void
}) => {
    return (
        <div onClick={onClick} className="border border-gray-300 py-4 px-4 flex justify-center w-[400px] cursor-pointer">
            <div className="flex text-xl">
                <div className="font-bold">
                    {index}. 
                </div>
                <div>
                    {name}
                </div>
            </div>
        </div>
    )
}