
import "./style.css"

type Params = {
    setShowModal: React.Dispatch<React.SetStateAction<boolean>>
    children?: React.ReactNode
}
const ContainerButtonBack = ({setShowModal, children}: Params) => {
    return (
    <div onClick={()=>setShowModal(false)} className="container">
        <div className="innerContainer">
            {children}
        </div>
    </div>
    )
}

export default ContainerButtonBack;