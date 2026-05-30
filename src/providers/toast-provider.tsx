import { Bounce, ToastContainer } from "react-toastify"

export function ToastProvider() {
    return (
        <ToastContainer
            position="top-right"
            autoClose={3500}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            draggable
            theme="dark"
            transition={Bounce}
        />
    )
}