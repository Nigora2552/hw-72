

interface Props {
    show: boolean
}

const BackDrop:React.FC<Props> = ({show=false}) => {
    return (
        <div className="modal-backdrop show" style={{display:show ? 'block' : 'none'}}>
        </div>
    );
};

export default BackDrop;