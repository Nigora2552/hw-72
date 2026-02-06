

import BackDrop from "../BackDrop/BackDrop.tsx";
import type {PropsWithChildren} from "react";

interface Props extends  PropsWithChildren{
    show: boolean;
}

const Modal:React.FC<Props> = ({show=false,children}) => {
    return (
        <>
            <BackDrop show={show}/>
            <div className='modal show' style={{display: show ? 'block' : 'none'}}>
                <div className='modal-dialog'>
                    <div className='modal-content h-auto'>
                        <div className='mx-2'>
                        </div>
                        <div>{children}</div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Modal;