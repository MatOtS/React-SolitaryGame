import { Draggable } from "@hello-pangea/dnd";


const Card = (props) => {

  //console.log(props)


  return (
    <Draggable draggableId={props.cardsValues.label} index={props.cardsValues.value}>
      {(provided) => (
        <div
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          ref={provided.innerRef}
        >
          <div className='w-50 h-80 bg-white rounded-lg shadow-lg text-5xl flex flex-col justify-between' style={{ "color": (props.symbol === "♥" || props.symbol === "♦" ? 'red' : 'black') }}>
            <div className="flex pl-2">{props.symbol}</div>
            <div className="">
              <p className="text-center italic">
                {props.cardsValues.label}
              </p>
            </div>
            <div className="flex justify-end pr-2" style={{ transform: "rotateX(180deg)" }}>{props.symbol}</div>
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default Card;