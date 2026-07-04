interface ConfirmActionProps {
    action: () => void
    setIsOpen: (value: boolean) => void
}

export default function ConfirmAction({ action, setIsOpen } : ConfirmActionProps) {

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white p-5 rounded-2xl shadow-md" data-aos="fade-up">
                <div className="flex gap-5 flex-col items-center">

                    <div className="flex gap-10 items-center p-5 text-white">
                        <button className="bg-blue-600 p-2 rounded-md cursor-pointer w-28" onClick={() => {
                            setIsOpen(false)
                            action()
                        }}>Confirmar</button>
                        <button className="bg-red-600 p-2 rounded-md cursor-pointer w-28" onClick={() => setIsOpen(false)}>Cancelar</button>
                    </div>

                </div>
            </div>
        </div>
    )
}  